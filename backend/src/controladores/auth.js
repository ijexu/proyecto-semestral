import bcrypt from "bcryptjs";
import { Op } from "sequelize";
import { Usuario } from "../modelos/index.js";
import { validarRegistro } from "../utils/validacion.js";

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


    res.status(201).json({ data: sinContrasena(nuevo) });
    
}