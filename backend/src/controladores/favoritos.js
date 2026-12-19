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

    if (!req.usuario) {
        return res.status(401).json({
            error: "Usuario no autenticado"
        });
    }

    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // Solo el propio usuario o un admin puede ver estos favoritos

    if (id !== req.usuario.id && req.usuario.rol !== "admin") {
        return res.status(403).json({
            error: "No tienes permiso para esta acción."
        });
    }

    // [IA E3] fin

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

    if (!req.usuario) {
        return res.status(401).json({
            error: "Usuario no autenticado"
        });
    }

    const usuarioId = req.usuario.id;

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

    if (!req.usuario) {
        return res.status(401).json({
            error: "Usuario no autenticado"
        });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de petición inválido"
        });
    }

    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no del cuerpo

    const { juegoId } = req.body;
    const usuarioId = req.usuario.id;

    // [IA E3] fin

    const errores = validarFavorito({
        usuarioId,
        juegoId
    });

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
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

    if (!req.usuario) {
        return res.status(401).json({
            error: "Usuario no autenticado"
        });
    }

    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no de la URL

    const usuarioId = req.usuario.id;

    // [IA E3] fin

    const juegoId = convertirId(req.params.juegoId);

    if (juegoId === null) {
        return res.status(400).json({
            error: "Identificador de juego inválido"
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