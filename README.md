# Casino Red label

Aplicación web de un casino en línea simulado. Los usuarios se registran (solo mayores de 18 años), inician sesión, administran sus fichas y su historial, exploran un catálogo de juegos con búsqueda, filtro por categoría y orden, marcan favoritos y editan su perfil.

El proyecto esta transitando desde una capa de servicios simulada (frontend/js/api.js) hacia un backend con Node.js, Express y una base de datos SQL. El frontend conserva por ahora su modo simulado; la integracion HTTP está pendiente. Las fichas son virtuales y no representan dinero real.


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
| localStorage | Persistencia de usuarios, sesión, favoritos y movimientos | API del navegador |
| Node.js | Entorno de ejecución del backend | Instalacción local |
| Express 5.3.0|	Servidor HTTP | npm |
| Sequelize 6.37.8 |	ORM y modelos relacionales | npm |
| SQLite / sqlite3 6.0.1 |	Base de datos local y controlador |	npm |
| bcryptjs 3.0.3 |	Hash de contraseñas | npm |
| cors 2.8.6 |	Configuración de orígenes permitidos |	npm |
| jsonwebtoken 9.0.3 |	Dependencia para autenticación JWT (pendiente de integración) | npm |

- Las vistas `index.html`, `register.html`, `tokens.html` y `config.html` usan CSS propio con la paleta del proyecto definida como variables (`styles/`).
- El backend utiliza módulos ES (`type: module`). Las versiones indicadas corresponden a las dependencias declaradas durante el desarrollo; consultar `backend/package-lock.json` para las versiones instaladas.

## Requisitos
- Node.js y npm para el backend. Se recomienda Node.js 22; comprobar la compatibilidad de las dependencias con la versión instalada.
- Navegador moderno (Chrome, Firefox o Edge).
- Conexión a internet, para cargar Tailwind y Alpine desde CDN.
- **Una** de estas opciones para servir los archivos: la extensión **Live Server** de VS Code, o Python 3.

> **Importante:** no abrir `index.html` con doble clic ni con `start index.html` (`file://`). El navegador bloquea `fetch` sobre archivos locales y los mocks no cargan. Siempre hay que usar un servidor local.

## Instalación y ejecución

1. Clonar el repositorio y entrar a la carpeta del frontend:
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
   Crear `backend/.env` a partir de `backend/.env.example.` En PowerShell:

   ``` powershell
   Copy-item .env.example .env
   ```

   Generar un JWT secreto local con:
   ```Bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))" 
   ```
   Copiar el resultado en `JWT_SECRETO`.

3. Sembrar la base de datos
   Desde `backend/`, con el servidor detenido:
   ```Bash
   npm run sembrar
   ```

   `scripts/sembrar.js` lee los cuatro JSON de `frontend/mocks/`, sincroniza los modelos, aplica hash a las contraseñas, inserta los registros y crea una cuenta de administrador de prueba.

4. Iniciar el backend
```Bash
npm run dev
```

5. Inciar el frontend
En otra terminal, desde la raíz del repositorio:
```Bash
cd frontend
python -m http.server 5500
```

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

## Datos simulados y persistencia del frontend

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

## Endpoints simulados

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

Las rutas de datos privados responden 401 si no hay sesión.


## Base de datos y modelos
Sequelize utiliza una instancia compartida definida en ´backend/src/db.js´. Los modelos se definen en `src/modelos/` y las asociaciones se centralizan en `src/modelos/index.js`.

| Modelo | Tabla | Atributos principales |
|---|---|---|
| Usuario | usuarios | id (PK), nombre, apellido, usuario, correo, nacimiento, contrasena, saldo, rol |
| Juego | juegos | id (PK), nombre, tipo, icono, descripcion, apuestaMinima, apuestaMaxima, activo |
| Movimiento | movimientos | id (PK), usuarioId (FK), tipo, monto, juegoId (FK opcional), nota, fecha |
| Favorito | favoritos | id (PK), usuarioId (FK), juegoId (FK) |

Relaciones previstas en los modelos:
- Usuario 1:N Movimiento, mediante usuarioId.
- Juego 1:N Movimiento, mediante juegoId (opcional).
- Usuario 1:N Favorito y Juego 1:N Favorito.
- Usuario N:M Juego mediante Favorito, con unicidad del par usuarioId, juegoId.


## Estructura del proyecto

```
proyecto-semestral/
├── README.md
├── .gitignore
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

Los nombres de archivos y carpetas están en minúscula y coinciden exactamente con las referencias del código (importante en Linux).

## Identidad visual

Paleta: `#820000` (rojo oscuro), `#a20e0e` (rojo), `#FF8B8B` (rosa) y `#FFDEDE` (rosa claro), con el fondo `images/backgroundcasinoff.png`. Las vistas se adaptan a móvil con `@media` o con las clases responsivas de Tailwind.

## Uso de IA

Se usó IA de forma consultiva. Cada consulta que aportó código, con sus prompts y respuestas completos, está registrada en [`ia/README.md`](ia/README.md). El código incorporado está marcado en los archivos fuente con comentarios `[IA] inicio` y `[IA] fin`.