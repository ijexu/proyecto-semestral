const EDAD_MINIMA = 18;
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// [IA E3] inicio · ia/2026-12-17_ashenkn_registro-validacion.md
function calcularEdad(fecha) {
    const hoy = new Date();
    const nacimiento = new Date(fecha + "T00:00");
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const aunNoCumple =
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() &&
            hoy.getDate() < nacimiento.getDate());
    if (aunNoCumple) edad--;
    return edad;
}
// [IA E3] fin

function limpiar(val) {
    if (typeof val ==="string") {
        return val.trim();
    }
    return "";
}

export function validarRegistro(datos) {
    const d = datos || {};
    const errores= {};

    if (!limpiar(d.nombre)) errores.nombre = "Falta el nombre";
    if (!limpiar(d.apellido)) errores.apellido = "Falta el apellido";
    if (!limpiar(d.usuario)) errores.usuario = "Falta el usuario";

    const correo = limpiar(d.correo);
    if (!correo) {
        errores.correo = "Falta el correo";
    } else if (!regexCorreo.test(correo)) {
        errores.correo = "El correo no es válido";
    }

    if (typeof d.contrasena !== "string" || d.contrasena === "") {
        errores.contrasena = "Falta la contraseña";
    } else if (d.contrasena.length < 4) {
        errores.contrasena = "La contraseña debe tener mínimo 4 caracteres";
    }

    const nac =limpiar(d.nacimiento);
    if (!nac) {
        errores.nacimiento = "Falta la fecha de nacimiento";
    } else if (isNaN(new Date(nac + "T00:00").getTime())) {
        errores.nacimiento = "Fecha no válida";
    } else if (calcularEdad(nac) < EDAD_MINIMA) {
        errores.nacimiento = `Debes tener al menos ${EDAD_MINIMA} años`;
    }

    if (Object.keys(errores).length > 0) {
        return errores;
    }
    return null;
}