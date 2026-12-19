import { Usuario, Juego, Favorito } from "../modelos/index.js";
import {
    validarFavorito,
    tieneErrores,
    esObjetoValido,
    convertirId
} from "../utils/validacion.js";

export async function obtenerFavoritosUsuario(req, res) {

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador de usuario inválido"
        });
    }

    const usuario = await Usuario.findByPk(id, {
        attributes: ["id"],
        include: [{
            model: Juego,
            as: "juegosFavoritos",
            through: {
                attributes: []
            }
        }]
    });

    if (!usuario) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    return res.status(200).json({
        data: usuario.juegosFavoritos
    });
}

export async function obtenerFavoritos(req, res) {

    const usuarioId = convertirId(req.query.usuarioId);

    if (usuarioId === null) {
        return res.status(400).json({
            error: "Identificador de usuario inválido"
        });
    }

    const usuario = await Usuario.findByPk(usuarioId);

    if (!usuario) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    const favoritos = await Favorito.findAll({
        where: { usuarioId }
    });

    return res.status(200).json({
        data: favoritos
    });
}

export async function agregarFavorito(req, res) {

    if (!esObjetoValido(req.body)) {
    return res.status(400).json({
        error: "Cuerpo de petición inválido"
    });
}

const errores = validarFavorito(req.body);

if (tieneErrores(errores)) {
    return res.status(422).json({
        error: "Datos inválidos",
        errores
    });
}

    const { usuarioId, juegoId } = req.body;

    if (
        !Number.isInteger(usuarioId) || usuarioId <= 0 ||
        !Number.isInteger(juegoId) || juegoId <= 0
    ) {
        return res.status(422).json({
            error: "Identificadores inválidos"
        });
    }

    const usuario = await Usuario.findByPk(usuarioId);

    if (!usuario) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    const juego = await Juego.findByPk(juegoId);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    const existente = await Favorito.findOne({
        where: {
            usuarioId,
            juegoId
        }
    });

    if (existente) {
        return res.status(409).json({
            error: "El juego ya está en tus favoritos"
        });
    }

    const favorito = await Favorito.create({
        usuarioId,
        juegoId
    });

    return res.status(201).json({
        data: favorito
    });
}

export async function quitarFavorito(req, res) {

    const usuarioId = convertirId(req.query.usuarioId);
    const juegoId = convertirId(req.params.juegoId);

    if (usuarioId === null || juegoId === null) {
        return res.status(400).json({
            error: "Identificadores inválidos"
        });
    }

    const eliminados = await Favorito.destroy({
        where: {
            usuarioId,
            juegoId
        }
    });

    if (eliminados === 0) {
        return res.status(404).json({
            error: "Favorito no encontrado"
        });
    }

    return res.status(204).end();
}