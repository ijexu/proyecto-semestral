
import {
    ValidationError,
    UniqueConstraintError,
    ForeignKeyConstraintError
} from "sequelize";

export function manejarErrores(err, req, res, next) {

    if (res.headersSent) {
        return next(err);
    }

    // JSON mal formado
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        err.type === "entity.parse.failed"
    ) {
        return res.status(400).json({
            error: "JSON mal formado"
        });
    }

    // Restricciones de unicidad
    if (err instanceof UniqueConstraintError) {
        return res.status(409).json({
            error: "El recurso ya existe"
        });
    }

    // Restricciones de claves foráneas
    if (err instanceof ForeignKeyConstraintError) {
        return res.status(409).json({
            error: "La operación incumple una relación entre recursos"
        });
    }

    // Validaciones del modelo
    if (err instanceof ValidationError) {

        const errores = {};

        for (const detalle of err.errors) {
            errores[detalle.path || "general"] =
                "Valor inválido";
        }

        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    // Errores inesperados
    console.error(err);

    return res.status(500).json({
        error: "Error interno del servidor"
    });
}

export function rutaNoEncontrada(req, res) {

    return res.status(404).json({
        error: "Ruta no encontrada"
    });
}
