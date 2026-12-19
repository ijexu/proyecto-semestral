# Casino Red label

Aplicación web de un casino en línea simulado. Los usuarios se registran (solo mayores de 18 años), inician sesión, administran sus fichas y su historial, exploran un catálogo de juegos con búsqueda, filtro por categoría y orden, marcan favoritos y editan su perfil.

El proyecto incorpora un backend REST con Node.js, Express, Sequelize y SQLite, con autenticación JWT, validaciones, búsqueda, filtrado, ordenamiento y paginación. La integración HTTP del frontend y las pruebas de extremo a extremo deben verificarse en la rama integrada. El modo simulado corresponde a la entrega anterior. Las fichas son virtuales y no representan dinero real.


Proyecto del curso Desarrollo Web y Móvil (CIT2008), segundo semestre 2026. **Entrega 3: backend y base de datos**

## Integrantes

| Nombre | Usuario GitHub |
|---|---|
| Alvaro Zavala | [@Ashenkn](https://github.com/Ashenkn) |
| Jesús Labraña | [@ijexu](https://github.com/ijexu) |

## Tecnologías y librerías

| Tecnología | Uso | Cómo se incluye |
|---|---|---|
| HTML5, CSS3 y JavaScript | Base de todo el proyecto | Archivos propios en `js/` y `styles/` |
| Tailwind CSS 3.4.17 | Estilos de `main.html` | CDN (`cdn.tailwindcss.com/3.4.17`) |
| Alpine.js 3.14.8 | Estado, listas, menú, dropdown y avisos de `main.html` | CDN (jsDelivr) |
| localStorage | Persistencia del modo simulado anterior; en modo HTTP, solo sesión/token y preferencias | API del navegador |
| Node.js | Entorno de ejecución del backend | Instalación local |
| Express 5.3.0|	Servidor HTTP | npm |
| Sequelize 6.37.8 |	ORM y modelos relacionales | npm |
| SQLite / sqlite3 6.0.1 |	Base de datos local y controlador |	npm |
| bcryptjs 3.0.3 |	Hash de contraseñas | npm |
| cors 2.8.6 |	Configuración de orígenes permitidos |	npm |
| jsonwebtoken 9.0.3 |	Generación y verificación de tokens JWT | npm |

- Las vistas `index.html`, `register.html`, `tokens.html` y `config.html` usan CSS propio con la paleta del proyecto definida como variables (`styles/`).
- El backend utiliza módulos ES (`type: module`). Las versiones indicadas corresponden a las dependencias declaradas durante el desarrollo; consultar `backend/package-lock.json` para las versiones instaladas.

## Requisitos
- Node.js y npm para el backend. Se recomienda Node.js 22; comprobar la compatibilidad de las dependencias con la versión instalada.
- Navegador moderno (Chrome, Firefox o Edge).
- Conexión a internet, para cargar Tailwind y Alpine desde CDN.
- **Una** de estas opciones para servir los archivos: la extensión **Live Server** de VS Code, o Python 3.

> **Importante:** no abrir `index.html` con doble clic ni con `start index.html` (`file://`). El navegador bloquea `fetch` sobre archivos locales y los mocks no cargan. Siempre hay que usar un servidor local.

## Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/ijexu/proyecto-semestral.git
   cd proyecto-semestral
   ```

2. Configurar el backend
   Desde la raíz del repositorio:
   ``` bash
   cd backend
   npm ci
   ```
   Si todavía no existe `package-lock.json`, ejecutar `npm install` y versionar el archivo generado.
   Crear `backend/.env` a partir de `backend/.env.example`. En PowerShell:

   ``` powershell
   Copy-item .env.example .env
   ```

   Generar un JWT secreto local con:
   ```Bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))" 
   ```
   Copiar el resultado en `JWT_SECRETO`.

### Variables de entorno

Configurar `backend/.env` antes de iniciar el servidor:

| Variable | Ejemplo local | Propósito |
|---|---|---|
| `PUERTO` | `3000` | Puerto del backend |
| `JWT_SECRETO` | Secreto aleatorio generado localmente | Firma de tokens |
| `JWT_EXPIRA` | `2h` | Vigencia del token |
| `ORIGEN_FRONTEND` | `http://localhost:5500` | Origen permitido por CORS |

No versionar `.env`, archivos SQLite ni `node_modules/`. Ajustar el origen al puerto real del frontend. Crear el directorio de almacenamiento indicado en `src/db.js` si no existe (por ejemplo, `datos/`).

3. Sembrar la base de datos
   Desde `backend/`, con el servidor detenido:
   ```Bash
   npm run sembrar
   ```

   **Advertencia:** ejecutar la siembra únicamente sobre una base de desarrollo; la sincronización con `force: true` elimina los registros anteriores.

   `scripts/sembrar.js` lee los cuatro JSON de `frontend/mocks/`, sincroniza los modelos, aplica hash a las contraseñas, inserta los registros y crea una cuenta de administrador de prueba.

4. Iniciar el backend
```Bash
npm run dev
```

5. Iniciar el frontend
En otra terminal, desde la raíz del repositorio:
```Bash
cd frontend
python -m http.server 5500
```

Abrir `http://localhost:5500/index.html`. Comprobar el backend en `http://localhost:3000/api/salud`. También se puede servir `frontend/` con Live Server, ajustando CORS al origen correspondiente.

## Credenciales de prueba

| Usuario | Contraseña | Saldo inicial | Rol | Disponibilidad |
|---|---|---|---|---|
| `usuario` | `1234` | 1000 | usuario | Mock y siembra |
| `camilo` | `abcd1234` | 2500 | usuario | Mock y siembra | 
| admin | 12345678 | 0 | admin | siembra del backend |

Credenciales exclusivamente de desarrollo. La cuenta de administrador está definida en el script de siembra.

## Vistas disponibles

| Vista | Archivo | Cómo llegar | Acceso |
|---|---|---|---|
| Iniciar sesión | `index.html` | Página de entrada | Público |
| Registro | `register.html` | Enlace "¡Regístrate!" en el login | Público |
| Inicio: saldo, favoritos y juegos | `main.html` | Se abre al iniciar sesión | Con sesión |
| Fichas e historial | `tokens.html` | Menú lateral → Tokens, o clic en el saldo | Con sesión |
| Configuración y perfil | `config.html` | Menú lateral → Configuración, o clic en la foto de perfil | Con sesión |

Las vistas con sesión redirigen a `index.html` si no hay sesión activa.

## Funcionalidades

- **Sesión:** login, cierre de sesión (`config.html` → Cerrar sesión) y protección de vistas privadas.
- **Juegos (`main.html`):** búsqueda por nombre, filtro por categoría (menú desplegable) y orden A-Z / Z-A.
- **Favoritos:** agregar y quitar con la estrella; el cambio se ve al instante y se revierte si la API falla.
- **Fichas (`tokens.html`):** depósito de fichas con actualización inmediata del saldo e historial de movimientos.
- **Perfil (`config.html`):** editar usuario, nombre, apellido, correo y contraseña; ver u ocultar la contraseña; eliminar la cuenta (con confirmación), que borra también sus favoritos y movimientos.
- **Componentes de interfaz:** menú lateral desplegable, menú desplegable de categorías, avisos (toasts) y pestañas Usuario / General en la configuración.
- **Estados de la interfaz en `main.html`:** cargando (skeleton), vacío (sin favoritos o sin resultados, con botón "Limpiar filtros") y error con botón "Reintentar".
- **Persistencia:** los cambios (cuentas, perfil, favoritos, fichas) se mantienen al recargar.

## Modo simulado anterior (referencia de Entrega 2)

- Los mocks están en `mocks/`: `usuarios.json`, `juegos.json` (12 registros, recurso principal), `favoritos.json` y `movimientos.json`.
- La primera vez que se pide un recurso, `js/api.js` lo carga desde `mocks/` y lo copia a `localStorage` (claves con prefijo `casino_v2_`). Desde entonces se lee y escribe ahí.
- Las vistas **nunca** leen los JSON ni `localStorage` directamente: siempre llaman a las funciones de `js/api.js`.
- Para volver a los datos originales, ejecutar `restablecerDatos()` en la consola del navegador y recargar.

### Formato de respuesta

Todas las funciones son asíncronas, simulan una latencia aleatoria de 300 a 800 ms y no lanzan excepciones: devuelven siempre el mismo formato.

```js
{ ok: true,  status: 200, data: { ... }, error: null }
{ ok: false, status: 401, data: null,    error: "Debes iniciar sesión." }
```

### Forzar errores

- Agregar `?fallar=1` a la URL de la página (por ejemplo `main.html?fallar=1`): las llamadas fallan con un 500 simulado y se ve el estado de error con "Reintentar".
- O ejecutar `configurarFalla(0.3)` en la consola para que falle el 30 % de las llamadas (`configurarFalla(0)` lo desactiva).

## Endpoints simulados anteriores (referencia histórica)

La columna "Se usa en" indica la vista que ya consume la función; "—" significa que está disponible en la capa de servicios pero aún no tiene pantalla.

| Función | Método | Ruta equivalente | Descripción | Se usa en |
|---|---|---|---|---|
| `registrarUsuarios(datos)` | POST | `/api/usuarios` | Crea un usuario (201). Error 400 si faltan datos, el correo es inválido o es menor de 18; 409 si el usuario ya existe. | `register.html` |
| `iniciarSesion(usuario, contrasena)` | POST | `/api/login` | Valida credenciales y guarda la sesión. Error 401 si son incorrectas. | `index.html` |
| `cerrarSesion()` | POST | `/api/logout` | Elimina la sesión. | `config.html` |
| `obtenerUsuarioActual()` | GET | `/api/perfil` | Datos del usuario con sesión (sin contraseña) o 401. | `main`, `tokens`, `config` |
| `actualizarPerfil(cambios)` | PUT | `/api/perfil` | Edita usuario, nombre, apellido, correo o contraseña. Errores 400 y 409. | `config.html` |
| `obtenerContrasena()` | GET | `/api/perfil/contrasena` | Devuelve la contraseña (solo existe por ser un mock). | `config.html` |
| `eliminarCuenta()` | DELETE | `/api/perfil` | Elimina la cuenta con sus movimientos y favoritos, y cierra la sesión. | `config.html` |
| `obtenerJuegos({busqueda, tipo, orden})` | GET | `/api/juegos` | Lista los juegos con búsqueda, filtro por tipo y orden. | `main.html` |
| `obtenerTiposDeJuego()` | GET | `/api/juegos/tipos` | Lista las categorías disponibles. | — |
| `obtenerJuego(id)` | GET | `/api/juegos/:id` | Devuelve un juego o 404. | — |
| `obtenerFavoritos()` | GET | `/api/favoritos` | Favoritos del usuario con sesión. | `main.html` |
| `agregarFavorito(juegoId)` | POST | `/api/favoritos` | Agrega un favorito (201). Errores 404 y 409. | `main.html` |
| `quitarFavorito(juegoId)` | DELETE | `/api/favoritos/:juegoId` | Quita un favorito o responde 404. | `main.html` |
| `obtenerMovimientos({tipo, orden})` | GET | `/api/movimientos` | Historial del usuario, con filtro y orden. | `tokens.html` |
| `depositarFichas(monto)` | POST | `/api/movimientos/deposito` | Suma fichas al saldo (201). Error 400 si el monto no es válido. | `tokens.html` |
| `retirarFichas(monto)` | POST | `/api/movimientos/retiro` | Resta fichas del saldo (201). Error 402 si el saldo es insuficiente. | — |
| `entrarAJuego(juegoId)` | POST | `/api/juegos/:id/entrada` | Descuenta la apuesta mínima (201). Errores 402, 403 y 404. | — |
| `actualizarNota(id, nota)` | PUT | `/api/movimientos/:id` | Edita la nota de un movimiento. | — |
| `eliminarMovimiento(id)` | DELETE | `/api/movimientos/:id` | Elimina un movimiento del historial. | — |

Las rutas de datos privados deben responder 401 si no hay sesión.


## API REST del backend

URL base: `http://localhost:3000/api`. Las siguientes tablas documentan el contrato previsto según los controladores y las peticiones de integración; comprobar rutas, permisos y códigos efectivos con `peticiones.http` antes de la entrega.

### Autenticación y perfil

| Método | Ruta | Acceso previsto | Éxito | Errores principales |
|---|---|---|---|---|
| POST | `/auth/registro` | Público | 201 | 422, 409 |
| POST | `/auth/login` | Público | 200 | 401, 422 |
| GET | `/auth/yo` | Sesión | 200 | 401 |
| POST | `/auth/logout` | Sesión | 204 | 401 |
| PUT | `/auth/perfil` | Sesión | 200 | 401, 409, 422 |
| DELETE | `/auth/cuenta` | Sesión | 204 | 401, 422 |

### Juegos, movimientos y favoritos

| Método | Ruta | Acceso previsto | Éxito | Errores principales |
|---|---|---|---|---|
| GET | `/salud` | Público | 200 | 500 |
| GET | `/juegos` | Público | 200 | 400 |
| GET | `/juegos/tipos` | Público | 200 | 500 |
| GET | `/juegos/:id` | Público | 200 | 400, 404 |
| POST | `/juegos` | Admin | 201 | 401, 403, 422 |
| PUT | `/juegos/:id` | Admin | 200 | 400, 401, 403, 404, 422 |
| DELETE | `/juegos/:id` | Admin | 204 | 400, 401, 403, 404, 409 |
| POST | `/juegos/:id/entrada` | Sesión | 201 | 400, 401, 402, 403, 404, 422 |
| GET | `/movimientos` | Propietario/admin | 200 | 400, 401, 403 |
| GET | `/movimientos/:id` | Propietario/admin | 200 | 400, 401, 403, 404 |
| POST | `/movimientos/deposito` | Propietario/admin | 201 | 401, 403, 404, 422 |
| POST | `/movimientos/retiro` | Propietario/admin | 201 | 401, 403, 404, 422 |
| PUT | `/movimientos/:id` | Propietario/admin | 200 | 400, 401, 403, 404, 422 |
| DELETE | `/movimientos/:id` | Propietario/admin | 204 | 400, 401, 403, 404 |
| GET | `/favoritos` | Propietario/admin | 200 | 400, 401, 403, 404 |
| POST | `/favoritos` | Propietario/admin | 201 | 401, 403, 404, 409, 422 |
| DELETE | `/favoritos/:juegoId` | Propietario/admin | 204 | 400, 401, 403, 404 |
| GET | `/usuarios/:id/favoritos` | Propietario/admin | 200 | 400, 401, 403, 404 |

Los permisos indicados son los requeridos para la integración, no una certificación de que todos los middlewares estén aplicados. No se debe exponer una ruta que devuelva contraseñas o hashes.

### Formatos HTTP

Éxito: `{"data": {...}}`. Listado paginado:

```json
{"data": [], "meta": {"pagina": 1, "limite": 10, "total": 0}}
```

Error de validación (422):

```json
{"error": "Datos inválidos", "errores": {"nombre": "El nombre es obligatorio"}}
```

Otros errores utilizan `{"error": "Mensaje"}`. HTTP 204 no contiene cuerpo. Los códigos 400, 401, 403, 404, 409, 422 y 500 representan respectivamente solicitud inválida, falta de autenticación, falta de permisos, recurso inexistente, conflicto, datos inválidos y error interno. El 402 se utiliza para saldo insuficiente al entrar a un juego. Los errores internos no deben exponer detalles sensibles.

### Búsqueda, filtros, ordenamiento y paginación

| Parámetro | Juegos | Movimientos |
|---|---|---|
| `buscar` | Nombre o descripción | Nota |
| `tipo` | tragamonedas, ruleta, cartas, dados | deposito, retiro, entrada |
| `activo` | true o false | — |
| `minHasta` | Apuesta mínima máxima admitida | — |
| `usuarioId` | — | ID de usuario, sujeto a permisos |
| `montoMin`, `montoMax` | — | Rango de montos |
| `fechaDesde`, `fechaHasta` | — | Fechas YYYY-MM-DD, inclusivas |
| `orden` | id, nombre, tipo, apuestaMinima, apuestaMaxima, activo | id, tipo, monto, fecha |
| `direccion` | ASC (predeterminado), DESC | ASC, DESC (predeterminado) |
| `pagina` | Entero positivo, defecto 1 | Igual |
| `limite` | Entero de 1 a 100, defecto 10 | Igual |

Orden predeterminado: nombre en juegos y fecha en movimientos. Los filtros se combinan; `meta.total` representa los registros que coinciden antes de paginar. Una página sin resultados devuelve una lista vacía. Los parámetros inválidos responden 400.

```http
GET /api/juegos?buscar=ruleta&activo=true&orden=nombre&direccion=ASC&pagina=1&limite=5
GET /api/movimientos?tipo=deposito&orden=monto&direccion=DESC&pagina=1&limite=10
Authorization: Bearer <token>
```

### Cuerpos de ejemplo

Registro: nombre, apellido, usuario, correo, contrasena y nacimiento (YYYY-MM-DD). Login: usuario y contrasena. Juego: nombre, tipo, icono, descripcion, apuestaMinima, apuestaMaxima y activo opcional. Depósito/retiro: usuarioId, monto y nota opcional. Entrada: usuarioId y monto opcional. Edición de movimiento: nota. Favorito: usuarioId y juegoId. La identidad autenticada debe prevalecer sobre cualquier identificador suministrado por el cliente; comprobar el contrato final de favoritos y movimientos con el frontend.

### Seguridad y sesión

El login devuelve un JWT que se envía en `Authorization: Bearer <token>` para acceder a rutas privadas. Las contraseñas se almacenan mediante hash bcrypt. Los roles son `usuario` y `admin`; el servidor debe verificar tanto el token como la propiedad del recurso o el rol requerido. El cierre de sesión debe retirar el token del cliente; no asumir revocación inmediata del JWT sin comprobar la implementación. CORS restringe el origen del frontend, pero no sustituye la autenticación.

## Pruebas de integración

Con el backend iniciado, abrir `peticiones.http` en VS Code con la extensión REST Client. Ejecutar primero el login correspondiente para obtener el token. Las pruebas de registro y eliminación temporal deben ejecutarse en orden; un registro repetido puede devolver 409. Utilizar exclusivamente datos de desarrollo.

Comprobar: salud; registro válido e inválido; login correcto e incorrecto; acceso sin token, con token inválido y con rol insuficiente; CRUD de juegos y movimientos; favoritos; búsqueda, filtros, orden y páginas; JSON mal formado; rutas inexistentes; persistencia al reiniciar el backend sin volver a sembrar; y navegación completa desde el frontend HTTP. Verificar que los datos privados de otro usuario no sean accesibles y que no se devuelvan hashes.

Los resultados esperados están documentados, pero la ejecución y la integración completa quedan por confirmar. La prueba final debe realizarse desde un clon limpio.

## Base de datos y modelos
Sequelize utiliza una instancia compartida definida en `backend/src/db.js`. Los modelos se definen en `src/modelos/` y las asociaciones se centralizan en `src/modelos/index.js`.

| Modelo | Tabla | Atributos principales |
|---|---|---|
| Usuario | usuarios | id (PK), nombre, apellido, usuario, correo, nacimiento, contrasena, saldo, rol |
| Juego | juegos | id (PK), nombre, tipo, icono, descripcion, apuestaMinima, apuestaMaxima, activo |
| Movimiento | movimientos | id (PK), usuarioId (FK), tipo, monto, juegoId (FK opcional), nota, fecha |
| Favorito | favoritos | id (PK), usuarioId (FK), juegoId (FK) |

Restricciones del diseño: usuario y correo únicos; saldo no negativo; montos y apuestas enteros positivos; apuesta máxima mayor o igual a la mínima; nota de hasta 60 caracteres; roles y tipos limitados a los valores admitidos. Las operaciones que modifican saldo e insertan movimientos deben ejecutarse en una transacción.

Relaciones de los modelos:
- Usuario 1:N Movimiento, mediante usuarioId.
- Juego 1:N Movimiento, mediante juegoId (opcional).
- Usuario 1:N Favorito y Juego 1:N Favorito.
- Usuario N:M Juego mediante Favorito, con unicidad del par usuarioId, juegoId.


## Estructura del proyecto

```
proyecto-semestral/
├── README.md
├── .gitignore
├── peticiones.http
├── ia/
│   └── README.md
├── frontend/
│   ├── index.html, register.html, main.html, tokens.html, config.html
│   ├── js/
│   ├── styles/
│   ├── images/
│   └── mocks/
│       ├── usuarios.json
│       ├── juegos.json
│       ├── movimientos.json
│       └── favoritos.json
└── backend/
    ├── package.json
    ├── package-lock.json
    ├── .env.example
    ├── .env                  # local, no versionado
    ├── datos/
    │   └── app.sqlite        # generado localmente
    ├── scripts/
    │   └── sembrar.js
    └── src/
        ├── servidor.js
        ├── app.js
        ├── db.js
        ├── modelos/
        │   ├── Usuario.js
        │   ├── Juego.js
        │   ├── Movimiento.js
        │   ├── Favorito.js
        │   └── index.js
        ├── rutas/
        ├── controladores/
        ├── middlewares/
        └── utils/
```

Respetar las mayúsculas y minúsculas de los nombres reales de archivos e imports, especialmente en Linux. Verificar el directorio SQLite con `src/db.js`.

## Identidad visual

Paleta: `#820000` (rojo oscuro), `#a20e0e` (rojo), `#FF8B8B` (rosa) y `#FFDEDE` (rosa claro), con el fondo `images/backgroundcasinoff.png`. Las vistas se adaptan a móvil con `@media` o con las clases responsivas de Tailwind.

## Uso de IA

Se usó IA de forma consultiva. Cada consulta que aportó código debe quedar registrada, con sus prompts y respuestas completos, en [`ia/README.md`](ia/README.md). El código incorporado debe quedar marcado en los archivos fuente con comentarios `[IA] inicio` y `[IA] fin`.