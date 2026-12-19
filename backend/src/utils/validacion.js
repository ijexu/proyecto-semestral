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