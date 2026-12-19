import bcrypt from "bcryptjs";
import { Op } from "sequelize";

// [IA E3] inicio
import { Usuario, Favorito, Movimiento } from "../modelos/index.js";
import sequelize from "../db.js";
// [IA E3] fin



import { validarRegistro } from "../utils/validacion.js";

import { generarToken } from "../utils/token.js";


const limpiarUsuario = (u) => {
    const obj = u.toJSON();
    delete obj.contrasena;
    return obj;
};

// [IA E3]  inicio · ia/2026-12-17_ashenkn_ruta-registro.md
// Quita la contraseña antes de devolver un usuario
function sinContrasena(usuario) {
    const datos = usuario.toJSON();
    delete datos.contrasena;
    return datos;
}
// [IA E3] fin

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
// POST /api/auth/registro
// [IA E3] fin
export async function registrar(req, res) {
    const errores = validarRegistro(req.body);
    if (errores) {
        // [IA E3] inicio
        return res.status(422).json({ error: "Revisa los datos.", errores });
        // [IA E3] fin
    }

    const nombreUsuario = req.body.usuario.trim();
    const correo = req.body.correo.trim().toLowerCase();

    const existente = await Usuario.findOne({
        where: { [Op.or]: [{ usuario: nombreUsuario }, { correo: correo }] }
    });
    if (existente) {
        // [IA E3] inicio
        return res.status(409).json({
            error: "Ese usuario o correo ya está en uso."
        });
        // [IA E3] fin
    }

    const nuevo = await Usuario.create({
        nombre: req.body.nombre.trim(),
        apellido: req.body.apellido.trim(),
        usuario: nombreUsuario,
        correo: correo,
        nacimiento: req.body.nacimiento,
        // [IA E3] inicio
        contrasena: await bcrypt.hash(req.body.contrasena, 10),
        // [IA E3] fin
        rol: "usuario"
    });



    return res.status(201).json({ data: limpiarUsuario(nuevo) });
}

    



export async function login(req, res) {
   
    const user = typeof req.body?.usuario === "string" ? req.body.usuario.trim() : "";
    const pass = typeof req.body?.contrasena === "string" ? req.body.contrasena : "";

    if (!user || !pass) {
   
        const errores = {};
        if (!user) errores.usuario = "Falta el usuario";
        if (!pass) errores.contrasena = "Falta la contraseña";

        return res.status(422).json({
            error: "Revisa los datos",
            errores
        });
        
    }

    const encontrado = await Usuario.findOne({ where: { usuario: user } });
    if (!encontrado) {
        return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }

    const coincide = await bcrypt.compare(pass, encontrado.contrasena);
    if (!coincide) {
        return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }

    const token = generarToken(encontrado);

    return res.json({
        data: { token, usuario: limpiarUsuario(encontrado) }
    });
}

// [IA E3] Inicio
// GET /api/auth/yo
export async function yo(req, res) {
    const usuario = await Usuario.findByPk(req.usuario.id);
    if (!usuario) {
        return res.status(401).json({ error: "Debes iniciar sesión." });
    }
    return res.json({ data: limpiarUsuario(usuario) });

}
// [IA E3] fin

export function logout(req, res) {
    res.status(204).send();
}



// [IA E3] inicio
// PUT /api/auth/perfil
// Solo toma del cuerpo los campos permitidos; rol, saldo, id y usuario se ignoran.
export async function actualizarPerfil(req, res) {
    const actual = await Usuario.findByPk(req.usuario.id);
    if (!actual) {
        return res.status(401).json({ error: "Debes iniciar sesión." });
    }

    const { nombre, apellido, correo, nacimiento, contrasena, contrasenaActual } = req.body ?? {};
    const errores = {};
    const cambios = {};

    for (const [campo, valor] of [["nombre", nombre], ["apellido", apellido]]) {
        if (valor === undefined) continue;
        if (typeof valor !== "string" || !valor.trim()) {
            errores[campo] = `El campo ${campo} no puede estar vacío`;
        } else {
            cambios[campo] = valor.trim();
        }
    }

    if (correo !== undefined) {
        const limpio = typeof correo === "string" ? correo.trim().toLowerCase() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio)) {
            errores.correo = "Correo inválido";
        } else {
            cambios.correo = limpio;
        }
    }

    if (nacimiento !== undefined) {
        const fecha = new Date(nacimiento);
        if (typeof nacimiento !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(nacimiento)
            || Number.isNaN(fecha.getTime()) || fecha > new Date()) {
            errores.nacimiento = "Fecha de nacimiento inválida";
        } else {
            cambios.nacimiento = nacimiento;
        }
    }

    if (contrasena !== undefined) {
        if (typeof contrasena !== "string" || contrasena.length < 8) {
            errores.contrasena = "La contraseña debe tener al menos 8 caracteres";
        } else if (typeof contrasenaActual !== "string" || !contrasenaActual) {
            errores.contrasenaActual = "Debes indicar tu contraseña actual";
        } else if (!(await bcrypt.compare(contrasenaActual, actual.contrasena))) {
            errores.contrasenaActual = "La contraseña actual es incorrecta";
        } else {
            cambios.contrasena = await bcrypt.hash(contrasena, 10);
        }
    }

    if (Object.keys(errores).length > 0) {
        return res.status(422).json({ error: "Revisa los datos.", errores });
    }
    if (Object.keys(cambios).length === 0) {
        return res.status(422).json({ error: "No hay datos para actualizar." });
    }

    if (cambios.correo) {
        const repetido = await Usuario.findOne({
            where: { correo: cambios.correo, id: { [Op.ne]: actual.id } }
        });
        if (repetido) {
            return res.status(409).json({ error: "Ese correo ya está en uso." });
        }
    }

    await actual.update(cambios);
    return res.json({ data: limpiarUsuario(actual) });
} 
// [IA E3] Final



// [IA E3] inicio
// DELETE /api/auth/cuenta
// Exige la contraseña, impide borrar al último admin y borra todo en una transacción.
export async function eliminarCuenta(req, res) {
    const contrasena = typeof req.body?.contrasena === "string" ? req.body.contrasena : "";
    if (!contrasena) {
        return res.status(422).json({
            error: "Revisa los datos.",
            errores: { contrasena: "Debes indicar tu contraseña" }
        });
    }

    const actual = await Usuario.findByPk(req.usuario.id);
    if (!actual) {
        return res.status(401).json({ error: "Debes iniciar sesión." });
    }

    if (!(await bcrypt.compare(contrasena, actual.contrasena))) {
        return res.status(422).json({
            error: "Revisa los datos.",
            errores: { contrasena: "La contraseña es incorrecta" }
        });
    }

    if (actual.rol === "admin") {
        const admins = await Usuario.count({ where: { rol: "admin" } });
        if (admins <= 1) {
            return res.status(409).json({
                error: "No puedes eliminar al único administrador."
            });
        }
    }

    await sequelize.transaction(async (t) => {
        await Favorito.destroy({ where: { usuarioId: actual.id }, transaction: t });
        await Movimiento.destroy({ where: { usuarioId: actual.id }, transaction: t });
        await actual.destroy({ transaction: t });
    });

    return res.status(204).send();
}
// [IA E3] fin