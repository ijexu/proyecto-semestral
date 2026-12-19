//
// [IA] inicio · ia/AAAA-MM-DD_usuario-github_capa-api.md
// Constantes: se reemplazan las dos originales (CLAVE_USUARIOS y CLAVE_SESION)
// por versiones con prefijo, para no chocar con datos viejos en localStorage.
// v2: invalida los datos viejos que quedaron en localStorage con los mocks erróneos
const PREFIJO = "casino_v2_";
const CLAVE_USUARIOS = PREFIJO + "usuarios";
const CLAVE_JUEGOS = PREFIJO + "juegos";
const CLAVE_FAVORITOS = PREFIJO + "favoritos";
const CLAVE_MOVIMIENTOS = PREFIJO + "movimientos";
const CLAVE_SESION = PREFIJO + "sesion";
const CLAVE_FALLA = PREFIJO + "prob_falla";
const LATENCIA_MIN = 300;
const LATENCIA_MAX = 800;
const DEPOSITO_MAX = 100000;

// [IA] fin




// [IA E3] inicio
// Configuración del modo de la capa de API.
// "mock": usa localStorage y mocks/*.json (comportamiento actual).
// "http": usa el backend real en URL_API.
const MODO_API = "mock";
const URL_API = "http://localhost:3000/api";
const CLAVE_TOKEN = PREFIJO + "token";
// [IA E3] fin










 
function esperar(ms) {
    return new Promise(function (resolve){
        setTimeout(resolve, ms);
    });
}
 
// [IA] inicio · ia/AAAA-MM-DD_usuario-github_capa-api.md
// ---------- Utilidades de la capa ----------
 
function latenciaAleatoria() {
    return LATENCIA_MIN + Math.random() * (LATENCIA_MAX - LATENCIA_MIN);
}
 
// Formato uniforme de respuesta: { ok, status, data, error }
function respuestaOk(data, status) {
    return { ok: true, status: status || 200, data: data, error: null };
}
 
function respuestaError(status, mensaje) {
    return { ok: false, status: status, data: null, error: mensaje };
}
 
// Error forzado: agregar ?fallar=1 a la URL, o llamar configurarFalla(0.3)
// para que falle el 30 % de las llamadas (configurarFalla(0) lo desactiva).
function configurarFalla(probabilidad) {
    localStorage.setItem(CLAVE_FALLA, String(probabilidad));
}
 
function debeFallar() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("fallar") === "1") return true;
    const probabilidad = parseFloat(localStorage.getItem(CLAVE_FALLA)) || 0;
    return Math.random() < probabilidad;
}
 
function guardarRecurso(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}
 
// Error con mensaje propio para que el usuario sepa qué falló (y no solo "no se pudo completar").
function errorDeMock(mensaje) {
    const error = new Error(mensaje);
    error.esMock = true;
    return error;
}
 
// La primera vez carga mocks/<archivo>.json y lo copia a localStorage.
// Desde entonces siempre se lee y se escribe en localStorage.
async function leerRecurso(clave, archivo) {
    const guardado = localStorage.getItem(clave);
    if (guardado) return JSON.parse(guardado);
 
    let res;
    try {
        res = await fetch("mocks/" + archivo + ".json");
    } catch (error) {
        // fetch falla siempre si la página se abre con doble clic (file://)
        throw errorDeMock(window.location.protocol === "file:"
            ? "Abre el proyecto con un servidor local (por ejemplo Live Server de VS Code), no con doble clic en el archivo."
            : "No se pudo conectar para cargar mocks/" + archivo + ".json");
    }
    if (!res.ok) {
        throw errorDeMock("No se encontró mocks/" + archivo + ".json (revisa mayúsculas y minúsculas en el nombre).");
    }
    const datos = await res.json();
    guardarRecurso(clave, datos);
    return datos;
}
 
function siguienteId(lista) {
    return lista.reduce(function (max, item) {
        return Math.max(max, item.id);
    }, 0) + 1;
}
 
// Envuelve cada operación: latencia, error forzado y errores inesperados.
async function solicitud(operacion) {
    await esperar(latenciaAleatoria());
    if (debeFallar()) {
        return respuestaError(500, "Error simulado del servidor. Intenta nuevamente.");
    }
    try {
        return await operacion();
    } catch (error) {
        console.error(error);
        return respuestaError(500, error && error.esMock
            ? error.message
            : "No se pudo completar la operación.");
    }
}
 
// Borra todos los datos guardados y vuelve a los mocks originales.
function restablecerDatos() {
    Object.keys(localStorage).forEach(function (clave) {
        if (clave.startsWith(PREFIJO)) localStorage.removeItem(clave);
    });
}
 
// ---------- Ayudas de sesión y usuarios ----------
 
function nombreSesion() {
    try {
        const sesion = JSON.parse(localStorage.getItem(CLAVE_SESION));
        return sesion ? sesion.usuario : null;
    } catch (error) {
        return null;
    }
}
 
// Solo revisa si hay sesión guardada (sirve para proteger vistas privadas).
function haySesion() {
    // [IA E3] inicio
    if (MODO_API === "http") {
        try {
            return localStorage.getItem(CLAVE_TOKEN) !== null;
        } catch (error) {
            return false;
        }
    }
    // [IA E3] fin
    return nombreSesion() !== null;
}
async function usuarioEnSesion() {
    const nombre = nombreSesion();
    if (nombre === null) return null;
 
    const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");
    return usuarios.find(function (user) {
        return user.usuario === nombre;
    }) || null;
}
 
function sinContrasena(usuario) {
    const copia = Object.assign({}, usuario);
    delete copia.contrasena;
    return copia;
}
 
async function cambiarSaldo(usuarioId, diferencia) {
    const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");
    const usuario = usuarios.find(function (user) {
        return user.id === usuarioId;
    });
    usuario.saldo += diferencia;
    guardarRecurso(CLAVE_USUARIOS, usuarios);
    return usuario.saldo;
}
 
function edadDesde(fecha) {
    const hoy = new Date();
    const nac = new Date(fecha + "T00:00");
    let edad = hoy.getFullYear() - nac.getFullYear();
    const aunNoCumple = hoy.getMonth() < nac.getMonth() ||
        (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate());
    if (aunNoCumple) edad--;
    return edad;
}
 
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// [IA] fin
 
// [IA] inicio · ia/AAAA-MM-DD_usuario-github_capa-api.md
// ---------- Usuarios y sesión ----------
// Versiones modificadas de tus funciones originales: ya no lanzan errores
// (throw) sino que devuelven { ok, status, data, error }. obtenerUsuarios()
// se reemplazó por leerRecurso(), porque la API no debe entregar la lista
// completa de usuarios.
 
function registrarUsuarios(nuevo) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("POST", "/auth/registro", nuevo);
    }
    // [IA E3] fin


    return solicitud(async function () {
        const datos = nuevo || {};
 
        if (!datos.nombre || !datos.apellido || !datos.usuario ||
            !datos.correo || !datos.nacimiento || !datos.contrasena) {
            return respuestaError(400, "Todos los campos son obligatorios.");
        }
        if (!CORREO_VALIDO.test(datos.correo)) {
            return respuestaError(400, "El correo no es válido.");
        }
        if (datos.contrasena.length < 4) {
            return respuestaError(400, "La contraseña debe tener al menos 4 caracteres.");
        }
        if (Number.isNaN(new Date(datos.nacimiento + "T00:00").getTime())) {
            return respuestaError(400, "La fecha de nacimiento no es válida.");
        }
        if (edadDesde(datos.nacimiento) < 18) {
            return respuestaError(400, "Debes tener al menos 18 años.");
        }
 
        const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");
        const existe = usuarios.some(function (user) {
            return user.usuario.toLowerCase() === datos.usuario.trim().toLowerCase();
        });
        if (existe) {
            return respuestaError(409, "Ese nombre de usuario ya está en uso.");
        }
 
        const registro = {
            id: siguienteId(usuarios),
            nombre: datos.nombre.trim(),
            apellido: datos.apellido.trim(),
            usuario: datos.usuario.trim(),
            correo: datos.correo.trim(),
            nacimiento: datos.nacimiento,
            contrasena: datos.contrasena,
            saldo: 0
        };
        usuarios.push(registro);
        guardarRecurso(CLAVE_USUARIOS, usuarios);
        return respuestaOk(sinContrasena(registro), 201);
    });
}
 
function iniciarSesion(usuario, contrasena) {

    // [IA E3] inicio
    if (MODO_API === "http") {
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
    // [IA E3] fin




    return solicitud(async function () {
        const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");
 
        const encontrado = usuarios.find(function (user) {
            return user.usuario === usuario && user.contrasena === contrasena;
        });
        if (!encontrado) {
            return respuestaError(401, "Usuario o contraseña incorrectos.");
        }
 
        localStorage.setItem(CLAVE_SESION, JSON.stringify({
            usuario: encontrado.usuario
        }));
        return respuestaOk(sinContrasena(encontrado));
    });
}
 
function obtenerUsuarioActual() {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("GET", "/auth/yo");
    }
    // [IA E3] fin



    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
        return respuestaOk(sinContrasena(usuario));
    });
}
 
// La sesión se borra de inmediato (antes de la latencia), para que funcione
// aunque la página cambie justo después de llamar a cerrarSesion().
function cerrarSesion() {


     if (MODO_API === "http") {
        // Se lee el token antes de borrarlo, para que logout aún lo reciba (tarea 19)
        const respuesta = peticionHttp("POST", "/auth/logout");
        try {
            localStorage.removeItem(CLAVE_TOKEN);
        } catch (error) { /* sin almacenamiento */ }
        return respuesta;
    }


    localStorage.removeItem(CLAVE_SESION);
    return solicitud(async function () {
        return respuestaOk(null);
    });
}
 
// Edita los datos del perfil. Acepta cualquiera de estos campos (los que no se envían
// quedan igual): nombre, apellido, usuario, correo, contrasena.
function actualizarPerfil(cambios) {

    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("PUT", "/auth/perfil", cambios);
    }
    // [IA E3] fin

    return solicitud(async function () {
        const actual = await usuarioEnSesion();
        if (!actual) return respuestaError(401, "Debes iniciar sesión.");

        const datos = cambios || {};
        const nombre = (datos.nombre !== undefined ? datos.nombre : actual.nombre).trim();
        const apellido = (datos.apellido !== undefined ? datos.apellido : actual.apellido).trim();
        const correo = (datos.correo !== undefined ? datos.correo : actual.correo).trim();
        const nombreUsuario = (datos.usuario !== undefined ? datos.usuario : actual.usuario).trim();
        const contrasena = datos.contrasena !== undefined ? datos.contrasena : actual.contrasena;

        if (!nombre || !apellido) {
            return respuestaError(400, "El nombre y el apellido no pueden estar vacíos.");
        }
        if (!nombreUsuario) {
            return respuestaError(400, "El nombre de usuario no puede estar vacío.");
        }
        if (!CORREO_VALIDO.test(correo)) {
            return respuestaError(400, "El correo no es válido.");
        }
        if (contrasena.length < 4) {
            return respuestaError(400, "La contraseña debe tener al menos 4 caracteres.");
        }

        const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");

        // El nombre de usuario debe seguir siendo único (sin contar al propio usuario)
        const enUso = usuarios.some(function (user) {
            return user.id !== actual.id &&
                user.usuario.toLowerCase() === nombreUsuario.toLowerCase();
        });
        if (enUso) return respuestaError(409, "Ese nombre de usuario ya está en uso.");

        const usuario = usuarios.find(function (user) {
            return user.id === actual.id;
        });
        usuario.nombre = nombre;
        usuario.apellido = apellido;
        usuario.correo = correo;
        usuario.usuario = nombreUsuario;
        usuario.contrasena = contrasena;
        guardarRecurso(CLAVE_USUARIOS, usuarios);

        // La sesión guarda el nombre de usuario: si cambió, hay que actualizarla
        localStorage.setItem(CLAVE_SESION, JSON.stringify({ usuario: nombreUsuario }));
        return respuestaOk(sinContrasena(usuario));
    });
}

// Solo para el botón "ver contraseña" de la configuración. En un servidor real la
// contraseña nunca se devolvería (se guarda cifrada); aquí es un mock.
function obtenerContrasena() {
    return solicitud(async function () {
        const actual = await usuarioEnSesion();
        if (!actual) return respuestaError(401, "Debes iniciar sesión.");
        return respuestaOk({ contrasena: actual.contrasena });
    });
}

// Elimina la cuenta en sesión junto con sus movimientos y favoritos, y cierra la sesión.
function eliminarCuenta(contrasena) {


       // [IA E3] inicio
    if (MODO_API === "http") {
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
    // [IA E3] fin


    return solicitud(async function () {
        const actual = await usuarioEnSesion();
        if (!actual) return respuestaError(401, "Debes iniciar sesión.");

        const usuarios = await leerRecurso(CLAVE_USUARIOS, "usuarios");
        guardarRecurso(CLAVE_USUARIOS, usuarios.filter(function (user) {
            return user.id !== actual.id;
        }));

        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos.filter(function (m) {
            return m.usuarioId !== actual.id;
        }));

        const favoritos = await leerRecurso(CLAVE_FAVORITOS, "favoritos");
        guardarRecurso(CLAVE_FAVORITOS, favoritos.filter(function (f) {
            return f.usuarioId !== actual.id;
        }));

        localStorage.removeItem(CLAVE_SESION);
        return respuestaOk(null);
    });
}
// [IA] fin
 
// [IA] inicio · ia/AAAA-MM-DD_usuario-github_capa-api.md
// ---------- Juegos ----------
 
function obtenerJuegos(opciones) {



    // [IA E3] inicio
    // En modo HTTP el backend devuelve todos los juegos: la búsqueda, el tipo y el orden se aplican aquí
    if (MODO_API === "http") {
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
    // [IA E3] fin





    return solicitud(async function () {
        const filtros = opciones || {};
        const texto = (filtros.busqueda || "").trim().toLowerCase();
        const tipo = filtros.tipo || "todos";
        const orden = filtros.orden || "asc";
 
        const juegos = await leerRecurso(CLAVE_JUEGOS, "juegos");
        const resultado = juegos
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
        return respuestaOk(resultado);
    });
}
 
function obtenerTiposDeJuego() {

    // [IA E3] inicio
    // En modo HTTP los tipos se sacan de la lista de juegos del backend
    if (MODO_API === "http") {
        return peticionHttp("GET", "/juegos").then(function (respuesta) {
            if (!respuesta.ok) return respuesta;
            const tipos = [];
            respuesta.data.forEach(function (juego) {
                if (!tipos.includes(juego.tipo)) tipos.push(juego.tipo);
            });
            return respuestaOk(tipos.sort(), respuesta.status);
        });
    }
    // [IA E3] fin

    return solicitud(async function () {
        const juegos = await leerRecurso(CLAVE_JUEGOS, "juegos");
        const tipos = [];
        juegos.forEach(function (juego) {
            if (!tipos.includes(juego.tipo)) tipos.push(juego.tipo);
        });
        return respuestaOk(tipos.sort());
    });
}
 
function obtenerJuego(id) {
    // [IA E3] inicio
    // En modo HTTP se pide un solo juego al backend; si no existe, responde 404
    if (MODO_API === "http") {
        return peticionHttp("GET", "/juegos/" + id);
    }
    // [IA E3] fin

    return solicitud(async function () {
        const juegos = await leerRecurso(CLAVE_JUEGOS, "juegos");
        const juego = juegos.find(function (j) {
            return j.id === Number(id);
        });
        if (!juego) return respuestaError(404, "El juego no existe.");
        return respuestaOk(juego);
    });
}
 
// ---------- Favoritos ----------
 
function obtenerFavoritos() {

    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("GET", "/favoritos");
    }
    // [IA E3] fin

    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const favoritos = await leerRecurso(CLAVE_FAVORITOS, "favoritos");
        return respuestaOk(favoritos.filter(function (f) {
            return f.usuarioId === usuario.id;
        }));
    });
}
 
function agregarFavorito(juegoId) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("POST", "/favoritos", { juegoId: Number(juegoId) });
    }
    // [IA E3] fin

    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const juegos = await leerRecurso(CLAVE_JUEGOS, "juegos");
        const existeJuego = juegos.some(function (j) {
            return j.id === Number(juegoId);
        });
        if (!existeJuego) return respuestaError(404, "El juego no existe.");
 
        const favoritos = await leerRecurso(CLAVE_FAVORITOS, "favoritos");
        const yaEsta = favoritos.some(function (f) {
            return f.usuarioId === usuario.id && f.juegoId === Number(juegoId);
        });
        if (yaEsta) return respuestaError(409, "El juego ya está en tus favoritos.");
 
        const nuevo = {
            id: siguienteId(favoritos),
            usuarioId: usuario.id,
            juegoId: Number(juegoId)
        };
        favoritos.push(nuevo);
        guardarRecurso(CLAVE_FAVORITOS, favoritos);
        return respuestaOk(nuevo, 201);
    });
}
 
function quitarFavorito(juegoId) {



    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("DELETE", "/favoritos/" + Number(juegoId));
    }
    // [IA E3] fin

    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const favoritos = await leerRecurso(CLAVE_FAVORITOS, "favoritos");
        const indice = favoritos.findIndex(function (f) {
            return f.usuarioId === usuario.id && f.juegoId === Number(juegoId);
        });
        if (indice === -1) {
            return respuestaError(404, "El juego no está en tus favoritos.");
        }
 
        const eliminado = favoritos.splice(indice, 1)[0];
        guardarRecurso(CLAVE_FAVORITOS, favoritos);
        return respuestaOk(eliminado);
    });
}
 
// ---------- Movimientos de fichas (CRUD principal) ----------
 
function obtenerMovimientos(opciones) {

    // [IA E3] inicio
    // El backend devuelve los movimientos del usuario sin filtrar: tipo y orden se aplican aquí
    if (MODO_API === "http") {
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
    // [IA E3] fin



    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const filtros = opciones || {};
        const tipo = filtros.tipo || "todos";
        const orden = filtros.orden || "desc";
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const resultado = movimientos
            .filter(function (m) {
                return m.usuarioId === usuario.id;
            })
            .filter(function (m) {
                return tipo === "todos" || m.tipo === tipo;
            })
            .sort(function (a, b) {
                const fa = a.fecha || "";
                const fb = b.fecha || "";
                return orden === "asc" ? fa.localeCompare(fb) : fb.localeCompare(fa);
            });
        return respuestaOk(resultado);
    });
}
 
// Crear (depósito): suma fichas al saldo.
function depositarFichas(monto) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("POST", "/movimientos/deposito", {
            monto: Number(monto),
            nota: "Depósito de fichas"
        });
    }
    // [IA E3] fin

    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const valor = Number(monto);
        if (!Number.isInteger(valor) || valor <= 0) {
            return respuestaError(400, "El monto debe ser un número entero mayor a 0.");
        }
        if (valor > DEPOSITO_MAX) {
            return respuestaError(400, "El depósito máximo es de " + DEPOSITO_MAX + " fichas.");
        }
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const nuevo = {
            id: siguienteId(movimientos),
            usuarioId: usuario.id,
            tipo: "deposito",
            monto: valor,
            juegoId: null,
            nota: "Depósito de fichas",
            fecha: new Date().toISOString().slice(0, 19)
        };
        movimientos.push(nuevo);
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos);
 
        const saldo = await cambiarSaldo(usuario.id, valor);
        return respuestaOk({ movimiento: nuevo, saldo: saldo }, 201);
    });
}
 
// IA inicio · retiro de fichas (lo necesita tokens.js para los botones negativos)
function retirarFichas(monto) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("POST", "/movimientos/retiro", {
            monto: Number(monto),
            nota: "Retiro de fichas"
        });
    }
    // [IA E3] fin


    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const valor = Number(monto);
        if (!Number.isInteger(valor) || valor <= 0) {
            return respuestaError(400, "El monto debe ser un número entero mayor a 0.");
        }
        if (usuario.saldo < valor) {
            return respuestaError(402, "Saldo insuficiente.");
        }
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const nuevo = {
            id: siguienteId(movimientos),
            usuarioId: usuario.id,
            tipo: "retiro",
            monto: valor,
            juegoId: null,
            nota: "Retiro de fichas",
            fecha: new Date().toISOString().slice(0, 19)
        };
        movimientos.push(nuevo);
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos);
 
        const saldo = await cambiarSaldo(usuario.id, -valor);
        return respuestaOk({ movimiento: nuevo, saldo: saldo }, 201);
    });
}
// IA fin
 
// Crear (entrada): descuenta la apuesta del saldo y la registra como movimiento.
// "monto" es opcional: si no se envía, se apuesta la apuestaMinima del juego.
// Debe estar entre apuestaMinima y apuestaMaxima.
function entrarAJuego(juegoId, monto) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        const cuerpo = monto === undefined ? {} : { monto: Number(monto) };
        return peticionHttp("POST", "/juegos/" + Number(juegoId) + "/entrada", cuerpo);
    }
    // [IA E3] fin



    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const juegos = await leerRecurso(CLAVE_JUEGOS, "juegos");
        const juego = juegos.find(function (j) {
            return j.id === Number(juegoId);
        });
        if (!juego) return respuestaError(404, "El juego no existe.");
        if (!juego.activo) {
            return respuestaError(403, "Este juego no está disponible por ahora.");
        }
 
        const precio = monto === undefined ? juego.apuestaMinima : Number(monto);
        if (!Number.isInteger(precio) || precio < juego.apuestaMinima || precio > juego.apuestaMaxima) {
            return respuestaError(400, "La apuesta debe ser un número entero entre " +
                juego.apuestaMinima + " y " + juego.apuestaMaxima + " fichas.");
        }
        if (usuario.saldo < precio) {
            return respuestaError(402, "Saldo insuficiente. La apuesta es de " + precio + " fichas.");
        }
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const nuevo = {
            id: siguienteId(movimientos),
            usuarioId: usuario.id,
            tipo: "entrada",
            monto: precio,
            juegoId: juego.id,
            nota: "Apuesta en " + juego.nombre,
            fecha: new Date().toISOString().slice(0, 19)
        };
        movimientos.push(nuevo);
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos);
 
        const saldo = await cambiarSaldo(usuario.id, -precio);
        return respuestaOk({ movimiento: nuevo, saldo: saldo }, 201);
    });
}
 
// Editar: solo se puede cambiar la nota; el monto nunca se modifica.
function actualizarNota(id, nota) {


    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("PUT", "/movimientos/" + Number(id), { nota: nota });
    }
    // [IA E3] fin


    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const texto = (nota || "").trim();
        if (!texto) return respuestaError(400, "La nota no puede estar vacía.");
        if (texto.length > 60) {
            return respuestaError(400, "La nota admite hasta 60 caracteres.");
        }
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const movimiento = movimientos.find(function (m) {
            return m.id === Number(id) && m.usuarioId === usuario.id;
        });
        if (!movimiento) return respuestaError(404, "El movimiento no existe.");
 
        movimiento.nota = texto;
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos);
        return respuestaOk(movimiento);
    });
}
 
// Eliminar: borra la fila del historial; no modifica el saldo.
function eliminarMovimiento(id) {

    // [IA E3] inicio
    if (MODO_API === "http") {
        return peticionHttp("DELETE", "/movimientos/" + Number(id));
    }
    // [IA E3] fin


    return solicitud(async function () {
        const usuario = await usuarioEnSesion();
        if (!usuario) return respuestaError(401, "Debes iniciar sesión.");
 
        const movimientos = await leerRecurso(CLAVE_MOVIMIENTOS, "movimientos");
        const indice = movimientos.findIndex(function (m) {
            return m.id === Number(id) && m.usuarioId === usuario.id;
        });
        if (indice === -1) return respuestaError(404, "El movimiento no existe.");
 
        const eliminado = movimientos.splice(indice, 1)[0];
        guardarRecurso(CLAVE_MOVIMIENTOS, movimientos);
        return respuestaOk(eliminado);
    });
}
// [IA] fin


// [IA E3] inicio
// Llama al backend real y traduce su respuesta al formato { ok, status, data, error }
// que ya usan todas las páginas. Si la respuesta trae "errores" por campo, los conserva.
async function peticionHttp(metodo, ruta, cuerpo) {
    const opciones = {
        method: metodo,
        headers: {}
    };

    // [IA E3] inicio
    // Si hay token guardado, se envía en cada petición como Bearer
    try {
        const token = localStorage.getItem(CLAVE_TOKEN);
        if (token) opciones.headers["Authorization"] = "Bearer " + token;
    } catch (error) { /* sin almacenamiento: se envía sin token */ }
    // [IA E3] fin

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

    // [IA E3] inicio
    // 401 con sesión: el token venció o no es válido, se borra y se vuelve al login.
    // El login se excluye: ahí un 401 solo significa "usuario o contraseña incorrectos".
    if (res.status === 401 && ruta !== "/auth/login") {
        try {
            localStorage.removeItem(CLAVE_TOKEN);
        } catch (error) { /* sin almacenamiento */ }
        resultado.error = "Tu sesión venció. Inicia sesión nuevamente.";
        window.location.replace("index.html");
    }
    // [IA E3] fin


    return resultado;
}
// [IA E3] fin