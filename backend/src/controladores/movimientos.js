import { Movimiento, Juego, Usuario } from "../modelos/index.js";
import sequelize from "../db.js";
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

function convertirMonto(valor) {

    if (
        typeof valor !== "string" ||
        valor.length === 0 ||
        /[^0-9]/.test(valor)
    ) {
        return null;
    }

    const numero = Number(valor);

    if (!Number.isSafeInteger(numero)) {
        return null;
    }

    return numero;
}

function convertirFecha(valor) {

    if (typeof valor !== "string") {
        return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        return null;
    }

    const fecha = new Date(valor + "T00:00:00Z");

    if (Number.isNaN(fecha.getTime())) {
        return null;
    }

    if (fecha.toISOString().slice(0, 10) !== valor) {
        return null;
    }

    return fecha;
}

export async function obtenerMovimientos(req, res) {

    const {
        buscar,
        usuarioId,
        tipo,
        montoMin,
        montoMax,
        fechaDesde,
        fechaHasta,
        orden = "fecha",
        direccion = "DESC",
        pagina,
        limite
    } = req.query;

    const where = {};

    // AUTENTICACIÓN Y AUTORIZACIÓN

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({
            error: "Usuario no autenticado"
        });
    }

    if (req.usuario.rol !== "admin") {
        where.usuarioId = req.usuario.id;
    }

    // TAREA 19: BÚSQUEDA

    if (
        buscar !== undefined &&
        typeof buscar !== "string"
    ) {
        return res.status(400).json({
            error: "Parámetro de búsqueda inválido"
        });
    }

    if (buscar && buscar.trim().length > 0) {
        where.nota = {
            [Op.like]: `%${buscar.trim()}%`
        };
    }

    // TAREA 20: FILTRO POR USUARIO

    if (usuarioId !== undefined) {

        const id = convertirId(usuarioId);

        if (id === null) {
            return res.status(400).json({
                error: "Identificador de usuario inválido"
            });
        }

        if (
            req.usuario.rol !== "admin" &&
            id !== req.usuario.id
        ) {
            return res.status(403).json({
                error: "No tienes permiso para consultar estos movimientos"
            });
        }

        where.usuarioId = id;
    }

    // TAREA 20: FILTRO POR TIPO

    const tiposPermitidos = [
        "deposito",
        "retiro",
        "entrada"
    ];

    if (tipo !== undefined) {

        if (!tiposPermitidos.includes(tipo)) {
            return res.status(400).json({
                error: "Tipo de movimiento inválido"
            });
        }

        where.tipo = tipo;
    }

    // TAREA 20: VALIDAR MONTOS

    const minimo = montoMin !== undefined
        ? convertirMonto(montoMin)
        : undefined;

    const maximo = montoMax !== undefined
        ? convertirMonto(montoMax)
        : undefined;

    if (minimo === null || maximo === null) {
        return res.status(400).json({
            error: "Monto inválido"
        });
    }

    if (
        minimo !== undefined &&
        maximo !== undefined &&
        minimo > maximo
    ) {
        return res.status(400).json({
            error: "El monto mínimo supera al máximo"
        });
    }

    // TAREA 20: CONSTRUIR FILTRO DE MONTOS

    const rangoMonto = {};

    if (minimo !== undefined) {
        rangoMonto[Op.gte] = minimo;
    }

    if (maximo !== undefined) {
        rangoMonto[Op.lte] = maximo;
    }

    if (
        minimo !== undefined ||
        maximo !== undefined
    ) {
        where.monto = rangoMonto;
    }

    // TAREA 20: VALIDAR FECHAS

    const desde = fechaDesde !== undefined
        ? convertirFecha(fechaDesde)
        : undefined;

    const hasta = fechaHasta !== undefined
        ? convertirFecha(fechaHasta)
        : undefined;

    if (desde === null || hasta === null) {
        return res.status(400).json({
            error: "Fecha inválida"
        });
    }

    if (
        desde !== undefined &&
        hasta !== undefined &&
        desde > hasta
    ) {
        return res.status(400).json({
            error: "Intervalo de fechas inválido"
        });
    }

    // TAREA 20: CONSTRUIR FILTRO DE FECHAS

    const rangoFecha = {};

    if (desde !== undefined) {
        rangoFecha[Op.gte] = desde;
    }

    if (hasta !== undefined) {

        const siguienteDia = new Date(hasta);

        siguienteDia.setUTCDate(
            siguienteDia.getUTCDate() + 1
        );

        rangoFecha[Op.lt] = siguienteDia;
    }

    if (
        desde !== undefined ||
        hasta !== undefined
    ) {
        where.fecha = rangoFecha;
    }

    // TAREA 21: ORDENAMIENTO

    const camposPermitidos = [
        "id",
        "tipo",
        "monto",
        "fecha"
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

    // TAREA 22: PAGINACIÓN
    const paginacion = construirPaginacion(pagina, limite);

    if (paginacion === null) {
        return res.status(400).json({
            error: "Parámetros de paginación inválidos"
        });
    }

    // EJECUTAR CONSULTA
    const { rows, count } = await Movimiento.findAndCountAll({
        where,
        order,
        limit: paginacion.limite,
        offset: paginacion.offset,
        include: [
            {
                model: Juego,
                as: "juego",
                required: false
            }
        ]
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

export async function obtenerMovimiento(req, res) {

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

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

export async function realizarDeposito(req, res) {

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarMovimiento({ ...req.body, usuarioId: req.usuario.id }, "deposito");

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const { monto, nota } = req.body;
    const usuarioId = req.usuario.id;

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

export async function realizarRetiro(req, res) {

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarMovimiento({ ...req.body, usuarioId: req.usuario.id }, "retiro");

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const { monto, nota } = req.body;
    const usuarioId = req.usuario.id;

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

export async function entrarAJuego(req, res) {

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const juegoId = convertirId(req.params.id);

    if (juegoId === null) {
        return res.status(400).json({
            error: "Identificador de juego inválido"
        });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarMovimiento({ ...req.body, usuarioId: req.usuario.id }, "entrada");

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const { monto } = req.body;
    const usuarioId = req.usuario.id;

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

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

    if (!esObjetoValido(req.body)) {
        return res.status(400).json({
            error: "Cuerpo de solicitud inválido"
        });
    }

    const errores = validarNota(req.body);

    if (tieneErrores(errores)) {
        return res.status(422).json({
            error: "Datos inválidos",
            errores
        });
    }

    const { nota } = req.body;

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

    if (!req.usuario || !Number.isSafeInteger(req.usuario.id) || req.usuario.id <= 0) {
        return res.status(401).json({ error: "Usuario no autenticado" });
    }

    const id = convertirId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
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

    await movimiento.destroy();

    return res.status(204).end();
}