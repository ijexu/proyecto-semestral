import { Usuario, Juego, Favorito } from "../modelos/index.js";

export async function obtenerFavoritosUsuario(req, res) {

    const id = req.params.id;


    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // Solo el propio usuario o un admin puede ver estos favoritos
    if (Number(id) !== req.usuario.id && req.usuario.rol !== "admin") {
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

    
    const favoritos = await Favorito.findAll({
        where: {
            usuarioId: req.usuario.id
        }
    });

    return res.status(200).json({
        data: favoritos
    });

}

export async function agregarFavorito(req, res) {

      // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no del cuerpo: nadie puede agregar favoritos a otro
    const { juegoId } = req.body;
    const usuarioId = req.usuario.id;
    // [IA E3] fin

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

    
    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no de la URL: nadie puede quitar favoritos de otro
    const usuarioId = req.usuario.id;
    // [IA E3] fin




    const juegoId = Number(req.params.juegoId);

    if (
        !Number.isInteger(usuarioId) || usuarioId <= 0 ||
        !Number.isInteger(juegoId) || juegoId <= 0
    ) {
        return res.status(422).json({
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
            error: "El juego no está en tus favoritos"
        });
    }

    return res.status(204).end();
}