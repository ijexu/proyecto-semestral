import { Juego } from "../modelos/index.js";
import {
    validarJuego,
    tieneErrores,
    esObjetoValido,
    convertirId
} from "../utils/validacion.js";

export async function obtenerJuegos(req, res) {

    const juegos = await Juego.findAll();

    return res.status(200).json({
        data: juegos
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