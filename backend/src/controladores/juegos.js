import { Juego } from "../modelos/index.js";
import { Op } from "sequelize";

import {
    validarMovimiento,
    validarNota,
    tieneErrores,
    esObjetoValido,
    convertirId,
    construirOrden,
    construirPaginacion
} from "../utils/validacion.js";

export async function obtenerJuegos(req, res) {

    const {
        buscar,
        tipo,
        activo,
        minHasta,
        orden = "nombre",
        direccion = "ASC",
        pagina,
        limite
    } = req.query;

    const where = {};

    // TAREA 19: Búsqueda

    if (
        buscar !== undefined &&
        typeof buscar !== "string"
    ) {
        return res.status(400).json({
            error: "Parámetro de búsqueda inválido"
        });
    }

    if (buscar && buscar.trim().length > 0) {

        const termino = `%${buscar.trim()}%`;

        where[Op.or] = [
            { nombre: { [Op.like]: termino } },
            { descripcion: { [Op.like]: termino } }
        ];
    }

    // TAREA 20: Filtro por categoría

    const tiposPermitidos = [
        "tragamonedas",
        "ruleta",
        "cartas",
        "dados"
    ];

    if (tipo !== undefined) {

        if (!tiposPermitidos.includes(tipo)) {
            return res.status(400).json({
                error: "Tipo de juego inválido"
            });
        }

        where.tipo = tipo;
    }

    // TAREA 20: Filtro por estado

    if (activo !== undefined) {

        if (!["true", "false"].includes(activo)) {
            return res.status(400).json({
                error: "Estado inválido"
            });
        }

        where.activo = activo === "true";
    }

    // TAREA 20: Filtro numérico

    if (minHasta !== undefined) {

        if (
            typeof minHasta !== "string" ||
            minHasta.length === 0 ||
            /[^0-9]/.test(minHasta)
        ) {
            return res.status(400).json({
                error: "Límite de apuesta inválido"
            });
        }

        const limiteApuesta = Number(minHasta);

        if (!Number.isSafeInteger(limiteApuesta)) {
            return res.status(400).json({
                error: "Límite de apuesta inválido"
            });
        }

        where.apuestaMinima = {
            [Op.lte]: limiteApuesta
        };
    }

    // TAREA 21: Ordenamiento

    const camposPermitidos = [
        "id",
        "nombre",
        "tipo",
        "apuestaMinima",
        "apuestaMaxima",
        "activo"
    ];

    const order = construirOrden(
        orden,
        direccion,
        camposPermitidos
    );

    if (order === null) {
        return res.status(400).json({
            error: "Parámetros de ordenamiento inválidos"
        });
    }

    // TAREA 22: Paginación

    const paginacion = construirPaginacion(
        pagina,
        limite
    );

    if (paginacion === null) {
        return res.status(400).json({
            error: "Parámetros de paginación inválidos"
        });
    }

    const { rows, count } = await Juego.findAndCountAll({
        where,
        order,
        limit: paginacion.limite,
        offset: paginacion.offset
    });

    return res.status(200).json({
        data: rows,
        meta: {
            pagina: paginacion.pagina,
            limite: paginacion.limite,
            total: count
        }
    });
}

export async function obtenerJuego(req, res) {

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

    const juego = await Juego.findByPk(id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    return res.status(200).json({
        data: juego
    });
}

export async function crearJuego(req, res) {

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarJuego(req.body);

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const {
        nombre,
        tipo,
        icono,
        descripcion,
        apuestaMinima,
        apuestaMaxima,
        activo
    } = req.body;

    const juego = await Juego.create({
        nombre: nombre.trim(),
        tipo,
        icono: icono.trim(),
        descripcion: descripcion.trim(),
        apuestaMinima,
        apuestaMaxima,
        activo
    });

    return res.status(201).json({
        data: juego
    });
}

export async function actualizarJuego(req, res) {

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

    const juego = await Juego.findByPk(id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarJuego(req.body);

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const {
        nombre,
        tipo,
        icono,
        descripcion,
        apuestaMinima,
        apuestaMaxima,
        activo
    } = req.body;

    await juego.update({
        nombre: nombre.trim(),
        tipo,
        icono: icono.trim(),
        descripcion: descripcion.trim(),
        apuestaMinima,
        apuestaMaxima,
        activo
    });

    return res.status(200).json({
        data: juego
    });
}

export async function eliminarJuego(req, res) {

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

    const juego = await Juego.findByPk(id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    await juego.destroy();

    return res.status(204).end();
}

export async function obtenerTiposDeJuego(req, res) {

    const juegos = await Juego.findAll({
        attributes: ["tipo"],
        group: ["tipo"],
        order: [["tipo", "ASC"]]
    });

    const tipos = juegos.map(juego => juego.tipo);

    return res.status(200).json({
        data: tipos
    });
}