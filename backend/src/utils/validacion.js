// [IA E3] inicio · ia/2026-12-17_ashenkn_registro-validacion.md
const EDAD_MINIMA = 18;
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    if (typeof val === "string") {
        return val.trim();
    }

    return "";
}

export function validarRegistro(datos) {
    const d = datos || {};
    const errores = {};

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

    const nac = limpiar(d.nacimiento);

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


export function esEnteroPositivo(valor) {
    return Number.isInteger(valor) && valor > 0;
}

export function esTextoValido(valor) {
    return typeof valor === "string" &&
           valor.trim().length > 0;
}

export function esBooleano(valor) {
    return typeof valor === "boolean";
}

export function esValorPermitido(valor, permitidos) {
    return permitidos.includes(valor);
}

export function tieneErrores(errores) {
    return Object.keys(errores).length > 0;
}


export function validarJuego(datos) {

    const errores = {};

    const {
        nombre,
        tipo,
        icono,
        descripcion,
        apuestaMinima,
        apuestaMaxima,
        activo
    } = datos;

    const tiposPermitidos = [
        "tragamonedas",
        "ruleta",
        "cartas",
        "dados"
    ];

    if (!esTextoValido(nombre)) {
        errores.nombre = "El nombre es obligatorio";
    }

    if (!esValorPermitido(tipo, tiposPermitidos)) {
        errores.tipo = "Tipo de juego no permitido";
    }

    if (!esTextoValido(icono)) {
        errores.icono = "El icono es obligatorio";
    }

    if (!esTextoValido(descripcion)) {
        errores.descripcion = "La descripción es obligatoria";
    }

    if (!esEnteroPositivo(apuestaMinima)) {
        errores.apuestaMinima = "Debe ser un entero positivo";
    }

    if (!esEnteroPositivo(apuestaMaxima)) {
        errores.apuestaMaxima = "Debe ser un entero positivo";
    }

    if (
        esEnteroPositivo(apuestaMinima) &&
        esEnteroPositivo(apuestaMaxima) &&
        apuestaMaxima < apuestaMinima
    ) {
        errores.apuestaMaxima =
            "Debe ser mayor o igual a la apuesta mínima";
    }

    if (activo !== undefined && !esBooleano(activo)) {
        errores.activo = "Debe ser un valor booleano";
    }

    return errores;
}


export function esObjetoValido(valor) {
    return valor !== null &&
           typeof valor === "object" &&
           !Array.isArray(valor);
}


export function validarMovimiento(datos, tipo) {

    const errores = {};

    const { usuarioId, monto, nota } = datos;

    if (!esEnteroPositivo(usuarioId)) {
        errores.usuarioId = "Debe ser un entero positivo";
    }

    if (tipo !== "entrada" || monto !== undefined) {

        if (!esEnteroPositivo(monto)) {
            errores.monto = "Debe ser un entero positivo";

        } else if (tipo === "deposito" && monto > 100000) {
            errores.monto = "El monto máximo es 100000";
        }
    }

    if (nota !== undefined && nota !== null) {

        if (typeof nota !== "string" || nota.length > 60) {
            errores.nota = "Debe ser un texto de máximo 60 caracteres";
        }
    }

    return errores;
}


export function validarNota(datos) {

    const errores = {};

    if (!esTextoValido(datos.nota)) {
        errores.nota = "La nota es obligatoria";

    } else if (datos.nota.trim().length > 60) {
        errores.nota = "Debe contener máximo 60 caracteres";
    }

    return errores;
}


export function validarFavorito(datos) {

    const errores = {};

    const { usuarioId, juegoId } = datos;

    if (!esEnteroPositivo(usuarioId)) {
        errores.usuarioId = "Debe ser un entero positivo";
    }

    if (!esEnteroPositivo(juegoId)) {
        errores.juegoId = "Debe ser un entero positivo";
    }

    return errores;
}


// Validación y conversión de identificadores

export function convertirId(valor) {

    if (typeof valor !== "string") {
        return null;
    }

    if (valor.length === 0 || /[^0-9]/.test(valor)) {
        return null;
    }

    const id = Number(valor);

    if (!Number.isSafeInteger(id) || id <= 0) {
        return null;
    }

    return id;
}


// Tarea 21: Ordenamiento

export function construirOrden(
    orden,
    direccion,
    camposPermitidos
) {
    if (!camposPermitidos.includes(orden)) {
        return null;
    }

    if (typeof direccion !== "string") {
        return null;
    }

    const direccionNormalizada =
        direccion.trim().toUpperCase();

    if (!["ASC", "DESC"].includes(direccionNormalizada)) {
        return null;
    }

    const order = [
        [orden, direccionNormalizada]
    ];

    if (orden !== "id") {
        order.push(["id", "ASC"]);
    }

    return order;
}


// Tarea 22: Paginación

export function construirPaginacion(
    pagina = "1",
    limite = "10"
) {
    const numeroPagina = convertirId(pagina);
    const numeroLimite = convertirId(limite);

    if (numeroPagina === null || numeroLimite === null) {
        return null;
    }

    if (numeroLimite > 100) {
        return null;
    }

    const offset = (numeroPagina - 1) * numeroLimite;

    if (!Number.isSafeInteger(offset)) {
        return null;
    }

    return {
        pagina: numeroPagina,
        limite: numeroLimite,
        offset
    };
}