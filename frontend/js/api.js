// [IA E3] inicio
// Capa de API: todas las funciones llaman al backend real y devuelven
// el formato { ok, status, data, error } que usan las páginas.
const PREFIJO = "casino_v2_";
const CLAVE_TOKEN = PREFIJO + "token";
const URL_API = "http://localhost:3000/api";

// ---------- Utilidades ----------

// Formato uniforme de respuesta: { ok, status, data, error }
function respuestaOk(data, status) {
    return { ok: true, status: status || 200, data: data, error: null };
}

function respuestaError(status, mensaje) {
    return { ok: false, status: status, data: null, error: mensaje };
}

// Solo revisa si hay token guardado (sirve para proteger vistas privadas).
function haySesion() {
    try {
        return localStorage.getItem(CLAVE_TOKEN) !== null;
    } catch (error) {
        return false;
    }
}

// Edad en años a partir de una fecha "AAAA-MM-DD" (la usa register.js).
function edadDesde(fecha) {
    const hoy = new Date();
    const nac = new Date(fecha + "T00:00");
    let edad = hoy.getFullYear() - nac.getFullYear();
    const aunNoCumple = hoy.getMonth() < nac.getMonth() ||
        (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate());
    if (aunNoCumple) edad--;
    return edad;
}

// ---------- Usuarios y sesión ----------

function registrarUsuarios(nuevo) {
    return peticionHttp("POST", "/auth/registro", nuevo);
}

function iniciarSesion(usuario, contrasena) {
    return peticionHttp("POST", "/auth/login", {
        usuario: usuario,
        contrasena: contrasena
    }).then(function (respuesta) {
        if (respuesta.ok) {
            try {
                localStorage.setItem(CLAVE_TOKEN, respuesta.data.token);
            } catch (error) { /* sin almacenamiento: la sesión no persistirá */ }
            return respuestaOk(respuesta.data.usuario, respuesta.status);
        }
        return respuesta;
    });
}

function obtenerUsuarioActual() {
    return peticionHttp("GET", "/auth/yo");
}

// El logout se lanza antes de borrar el token, para que aún lo reciba.
function cerrarSesion() {
    const respuesta = peticionHttp("POST", "/auth/logout");
    try {
        localStorage.removeItem(CLAVE_TOKEN);
    } catch (error) { /* sin almacenamiento */ }
    return respuesta;
}

function actualizarPerfil(cambios) {
    return peticionHttp("PUT", "/auth/perfil", cambios);
}

function eliminarCuenta(contrasena) {
    return peticionHttp("DELETE", "/auth/cuenta", { contrasena: contrasena })
        .then(function (respuesta) {
            // Solo se borra el token si el servidor eliminó la cuenta (204).
            // Un error de contraseña (422) no debe cerrar la sesión.
            if (respuesta.ok) {
                try {
                    localStorage.removeItem(CLAVE_TOKEN);
                } catch (error) { /* sin almacenamiento */ }
            }
            return respuesta;
        });
}

// ---------- Juegos ----------

// El backend devuelve todos los juegos: búsqueda, tipo y orden se aplican aquí.
function obtenerJuegos(opciones) {
    const filtros = opciones || {};
    const texto = (filtros.busqueda || "").trim().toLowerCase();
    const tipo = filtros.tipo || "todos";
    const orden = filtros.orden || "asc";

    return peticionHttp("GET", "/juegos").then(function (respuesta) {
        if (!respuesta.ok) return respuesta;
        const resultado = respuesta.data
            .filter(function (juego) {
                return juego.nombre.toLowerCase().includes(texto);
            })
            .filter(function (juego) {
                return tipo === "todos" || juego.tipo === tipo;
            })
            .sort(function (a, b) {
                return orden === "desc"
                    ? b.nombre.localeCompare(a.nombre)
                    : a.nombre.localeCompare(b.nombre);
            });
        return respuestaOk(resultado, respuesta.status);
    });
}

// Los tipos se sacan de la lista de juegos del backend.
function obtenerTiposDeJuego() {
    return peticionHttp("GET", "/juegos").then(function (respuesta) {
        if (!respuesta.ok) return respuesta;
        const tipos = [];
        respuesta.data.forEach(function (juego) {
            if (!tipos.includes(juego.tipo)) tipos.push(juego.tipo);
        });
        return respuestaOk(tipos.sort(), respuesta.status);
    });
}

function obtenerJuego(id) {
    return peticionHttp("GET", "/juegos/" + id);
}

// ---------- Favoritos ----------

function obtenerFavoritos() {
    return peticionHttp("GET", "/favoritos");
}

function agregarFavorito(juegoId) {
    return peticionHttp("POST", "/favoritos", { juegoId: Number(juegoId) });
}

function quitarFavorito(juegoId) {
    return peticionHttp("DELETE", "/favoritos/" + Number(juegoId));
}

// ---------- Movimientos de fichas ----------

// El backend devuelve los movimientos del usuario sin filtrar: tipo y orden se aplican aquí.
function obtenerMovimientos(opciones) {
    const filtros = opciones || {};
    const tipo = filtros.tipo || "todos";
    const orden = filtros.orden || "desc";

    return peticionHttp("GET", "/movimientos").then(function (respuesta) {
        if (!respuesta.ok) return respuesta;
        const resultado = respuesta.data
            .filter(function (m) {
                return tipo === "todos" || m.tipo === tipo;
            })
            .sort(function (a, b) {
                const fa = a.fecha || "";
                const fb = b.fecha || "";
                return orden === "asc" ? fa.localeCompare(fb) : fb.localeCompare(fa);
            });
        return respuestaOk(resultado, respuesta.status);
    });
}

function depositarFichas(monto) {
    return peticionHttp("POST", "/movimientos/deposito", {
        monto: Number(monto),
        nota: "Depósito de fichas"
    });
}

function retirarFichas(monto) {
    return peticionHttp("POST", "/movimientos/retiro", {
        monto: Number(monto),
        nota: "Retiro de fichas"
    });
}

// "monto" es opcional: si no se envía, el backend usa la apuesta mínima.
function entrarAJuego(juegoId, monto) {
    const cuerpo = monto === undefined ? {} : { monto: Number(monto) };
    return peticionHttp("POST", "/juegos/" + Number(juegoId) + "/entrada", cuerpo);
}

function actualizarNota(id, nota) {
    return peticionHttp("PUT", "/movimientos/" + Number(id), { nota: nota });
}

function eliminarMovimiento(id) {
    return peticionHttp("DELETE", "/movimientos/" + Number(id));
}

// ---------- Petición al backend ----------
// Llama al backend real y traduce su respuesta al formato { ok, status, data, error }.
// Si la respuesta trae "errores" por campo, los conserva.
async function peticionHttp(metodo, ruta, cuerpo) {
    const opciones = {
        method: metodo,
        headers: {}
    };

    // Si hay token guardado, se envía en cada petición como Bearer
    try {
        const token = localStorage.getItem(CLAVE_TOKEN);
        if (token) opciones.headers["Authorization"] = "Bearer " + token;
    } catch (error) { /* sin almacenamiento: se envía sin token */ }

    if (cuerpo !== undefined) {
        opciones.headers["Content-Type"] = "application/json";
        opciones.body = JSON.stringify(cuerpo);
    }

    let res;
    try {
        res = await fetch(URL_API + ruta, opciones);
    } catch (error) {
        return respuestaError(0, "No se pudo conectar con el servidor.");
    }

    // 204 No Content: no hay cuerpo que leer
    if (res.status === 204) return respuestaOk(null, 204);

    let json = null;
    try {
        json = await res.json();
    } catch (error) {
        json = null;
    }

    if (res.ok) {
        return respuestaOk(json ? json.data : null, res.status);
    }

    const resultado = respuestaError(
        res.status,
        (json && json.error) || "No se pudo completar la operación."
    );
    if (json && json.errores) resultado.errores = json.errores;

    // 401 con sesión: el token venció o no es válido, se borra y se vuelve al login.
    // El login se excluye: ahí un 401 solo significa "usuario o contraseña incorrectos".
    if (res.status === 401 && ruta !== "/auth/login") {
        try {
            localStorage.removeItem(CLAVE_TOKEN);
        } catch (error) { /* sin almacenamiento */ }
        resultado.error = "Tu sesión venció. Inicia sesión nuevamente.";
        window.location.replace("index.html");
    }

    return resultado;
}
// [IA E3] fin