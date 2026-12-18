import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import { Usuario } from "../modelos/index.js";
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