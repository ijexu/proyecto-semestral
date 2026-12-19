import { Movimiento, Juego, Usuario } from "../modelos/index.js";
import sequelize from "../db.js";
import {
    validarMovimiento,
    validarNota,
    tieneErrores,
    esObjetoValido
} from "../utils/validacion.js";

export async function obtenerMovimientos(req, res) {

    const movimientos = await Movimiento.findAll({


        // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
        where: { usuarioId: req.usuario.id },
        // [IA E3] fin


        include: [{
            model: Juego,
            as: "juego"
        }]
    });

    return res.status(200).json({
        data: movimientos
    });
}

export async function obtenerMovimiento(req, res) {
    const id = req.params.id;

    const movimiento = await Movimiento.findByPk(id, {
        include: [
            {
                model: Juego,
                as: "juego"
            },
            {
                model: Usuario,
                as: "usuario",
                attributes: ["id", "nombre", "usuario"]
            }
        ]
    });

       // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // Si no existe o es de otro usuario, responde 404 igual (no revela que existe)
    if (!movimiento || movimiento.usuarioId !== req.usuario.id) {
        return res.status(404).json({
            error: "Movimiento no encontrado"
        });
    }
    // [IA E3] fin

    return res.status(200).json({
        data: movimiento
    });
}
// ---------- DEPOSITO ---------- 
export async function realizarDeposito(req, res) {
   
    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no del cuerpo: nadie puede depositar en la cuenta de otro
   
    const { monto, nota } = req.body;
    const usuarioId = req.usuario.id;
    // [IA E3] fin



    if (!Number.isInteger(monto) || monto <= 0 || monto > 100000) {
        return res.status(422).json({
            error: "Monto inválido",
            errores: {
                monto: "Debe ser un entero entre 1 y 100000"
            }
        });
    }

    const resultado = await sequelize.transaction(async (t) => {

        const usuario = await Usuario.findByPk(usuarioId, {
            transaction: t
        });

        if (!usuario) {
            return null;
        }

        await usuario.increment("saldo", {
            by: monto,
            transaction: t
        });

        const movimiento = await Movimiento.create({
            usuarioId: usuario.id,
            tipo: "deposito",
            monto,
            juegoId: null,
            nota
        }, {
            transaction: t
        });

        await usuario.reload({
            transaction: t
        });

        return {
            movimiento,
            saldo: usuario.saldo
        };
    });

    if (!resultado) {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    return res.status(201).json({
        data: resultado
    });
}
// ---------- RETIRO ---------- 
export async function realizarRetiro(req, res) {


    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no del cuerpo: nadie puede retirar de la cuenta de otro

    const { monto, nota } = req.body;
    const usuarioId = req.usuario.id;

    // [IA E3] fin




    if (!Number.isInteger(monto) || monto <= 0) {
        return res.status(422).json({
            error: "Monto inválido",
            errores: {
                monto: "Debe ser un entero positivo"
            }
        });
    }

    const resultado = await sequelize.transaction(async (t) => {

        const usuario = await Usuario.findByPk(usuarioId, {
            transaction: t
        });

        if (!usuario) {
            return { error: "usuario" };
        }

        if (usuario.saldo < monto) {
            return { error: "saldo" };
        }

        await usuario.decrement("saldo", {
            by: monto,
            transaction: t
        });

        const movimiento = await Movimiento.create({
            usuarioId: usuario.id,
            tipo: "retiro",
            monto,
            juegoId: null,
            nota
        }, {
            transaction: t
        });

        await usuario.reload({
            transaction: t
        });

        return {
            movimiento,
            saldo: usuario.saldo
        };
    });

    if (resultado.error === "usuario") {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    if (resultado.error === "saldo") {
        return res.status(422).json({
            error: "Saldo insuficiente",
            errores: {
                monto: "El monto supera el saldo disponible"
            }
        });
    }

    return res.status(201).json({
        data: resultado
    });
}
// -------------- CUANDO0 ENTRAS A UN JUEGO --------------
export async function entrarAJuego(req, res) {
    const juegoId = req.params.id;
  

    // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // El usuario sale del token y no del cuerpo: nadie puede apostar con las fichas de otro
    const { monto } = req.body;
    const usuarioId = req.usuario.id;
    // [IA E3] fin


    const resultado = await sequelize.transaction(async (t) => {

        const usuario = await Usuario.findByPk(usuarioId, {
            transaction: t
        });

        if (!usuario) {
            return { error: "usuario" };
        }

        const juego = await Juego.findByPk(juegoId, {
            transaction: t
        });

        if (!juego) {
            return { error: "juego" };
        }

        if (!juego.activo) {
            return { error: "inactivo" };
        }

        const precio = monto === undefined
            ? juego.apuestaMinima
            : monto;

        if (
            !Number.isInteger(precio) ||
            precio <= 0 ||
            precio < juego.apuestaMinima ||
            precio > juego.apuestaMaxima
        ) {
            return { error: "monto" };
        }

        if (usuario.saldo < precio) {
            return { error: "saldo" };
        }

        await usuario.decrement("saldo", {
            by: precio,
            transaction: t
        });

        const movimiento = await Movimiento.create({
            usuarioId: usuario.id,
            tipo: "entrada",
            monto: precio,
            juegoId: juego.id,
            nota: `Apuesta en ${juego.nombre}`.slice(0, 60)
        }, {
            transaction: t
        });

        await usuario.reload({
            transaction: t
        });

        return {
            movimiento,
            saldo: usuario.saldo
        };
    });

    if (resultado.error === "usuario") {
        return res.status(404).json({
            error: "Usuario no encontrado"
        });
    }

    if (resultado.error === "juego") {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    if (resultado.error === "inactivo") {
        return res.status(403).json({
            error: "Juego no disponible"
        });
    }

    if (resultado.error === "monto") {
        return res.status(422).json({
            error: "Monto inválido",
            errores: {
                monto: "La apuesta debe respetar los límites del juego"
            }
        });
    }

    if (resultado.error === "saldo") {
        return res.status(402).json({
            error: "Saldo insuficiente"
        });
    }

    return res.status(201).json({
        data: resultado
    });
}

export async function actualizarNota(req, res) {
    const id = req.params.id;
    const { nota } = req.body;

    if (
        typeof nota !== "string" ||
        nota.trim().length === 0 ||
        nota.trim().length > 60
    ) {
        return res.status(422).json({
            error: "Nota inválida",
            errores: {
                nota: "Debe contener entre 1 y 60 caracteres"
            }
        });
    }

    const movimiento = await Movimiento.findByPk(id);

      // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // Si no existe o es de otro usuario, responde 404 igual
    if (!movimiento || movimiento.usuarioId !== req.usuario.id) {
        return res.status(404).json({
            error: "Movimiento no encontrado"
        });
    }
    // [IA E3] fin

    await movimiento.update({
        nota: nota.trim()
    });

    return res.status(200).json({
        data: movimiento
    });
}
export async function eliminarMovimiento(req, res) {
    const id = req.params.id;

    const movimiento = await Movimiento.findByPk(id);

      // [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
    // Si no existe o es de otro usuario, responde 404 igual
    if (!movimiento || movimiento.usuarioId !== req.usuario.id) {
        return res.status(404).json({
            error: "Movimiento no encontrado"
        });
    }
    // [IA E3] fin

    await movimiento.destroy();

    return res.status(204).end();
}