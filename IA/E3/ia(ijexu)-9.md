- **Fecha:** 2026-17-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** `README.md`

## Objetivo

Modificar README orientado a la entrega 3

## Conversación (texto completo, sin editar)

### Prompt 1
De lo te he hablado del proyecto, menciona todas las tecnologias y librerias que he usado
### Respuesta 1
Considerando  nuestra conversación, has trabajado con lo siguiente:
1. Tecnologías principales
Tecnología	Versión	Uso
JavaScript	ES Modules	Lenguaje de programación del backend.
Node.js	26.13.0	Entorno de ejecución de JavaScript.
SQLite	—	Base de datos relacional.
JSON	—	Formato de los datos iniciales para la siembra.
2. Librerías instaladas mediante npm
Librería	Versión	Uso	Estado
express	^5.3.0	Configuración del servidor HTTP.	Utilizada
sequelize	^6.37.8	Conexión, modelos, relaciones y consultas.	Utilizada
sqlite3	^6.0.1	Controlador de SQLite.	Utilizada
bcryptjs	^3.0.3	Hash de contraseñas durante la siembra.	Utilizada
cors	^2.8.6	Configuración de orígenes permitidos.	Utilizada
jsonwebtoken	^9.0.3	Autenticación mediante JWT.	Instalada, pendiente de utilizar
3. Módulos nativos de Node.js
Módulo	Uso
node:fs/promises	Lectura de archivos JSON mediante readFile().
node:crypto	Generación de secretos criptográficos; te enseñé a utilizarlo, pero no confirmaste su ejecución.
4. Herramientas de desarrollo
Herramienta	Uso
npm	Instalación de dependencias y ejecución de scripts.
Git	Control de versiones y creación de ramas.
GitHub	Gestión del repositorio remoto.
Visual Studio Code	Edición del código.
PowerShell	Ejecución de comandos.
5. Conceptos y conocimientos aplicados
Estos no son tecnologías ni librerías propiamente dichas, pero los hemos trabajado durante el desarrollo.
- Programación asíncrona (async, await, Promise.all()).
- Modularización (import, export).
- Variables de entorno (.env, process.env).
- Manejo de excepciones (try, catch, finally).
- Configuración de servidores HTTP.
- Middlewares.
- CORS.
- ORM.
- Modelado de bases de datos.
- Restricciones y validaciones de atributos.
- Relaciones 1:N y N:M.
- Siembra de datos (seeding).
- Lectura y conversión de archivos JSON.
- Hashing de contraseñas.
- Consultas e inserciones mediante Sequelize.
- Separación de responsabilidades.

### Prompt 2

Según el README que adjuntare, dime que cosas debería agregar, por ejemplo en la instalación y ejecución no se exactamente que debería instalar alguien externo para poder acceder correctamente, y así con todas las demás secciones, menciona que debería tener cada una no redactes nada para mí, deja que yo me encargue de eso, únicamente te pido orientación
### README
Casino Red label

Aplicación web de un casino en línea simulado. Los usuarios se registran (solo mayores de 18 años), inician sesión, administran sus fichas y su historial, exploran un catálogo de juegos con búsqueda, filtro por categoría y orden, marcan favoritos y editan su perfil.

El proyecto esta transitando desde una capa de servicios simulada (frontend/js/api.js) hacia un backend con Node.js, Express y una base de datos SQL. El frontend conserva por ahora su modo simulado; la integracion HTTP está pendiente. Las fichas son virtuales y no representan dinero real.


Proyecto del curso Desarrollo Web y Móvil (CIT2008), segundo semestre 2026. **Entrega 3: backend y base de datos**

Integrantes

| Nombre | Usuario GitHub |
|---|---|
| Alvaro Zavala | [@Ashenkn](https://github.com/Ashenkn) |
| Jesús Labraña | [@ijexu](https://github.com/ijexu) |

Tecnologías y librerías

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

Requisitos
- Node.js y npm para el backend. Se recomienda Node.js 22; comprobar la compatibilidad de las dependencias con la versión instalada.
- Navegador moderno (Chrome, Firefox o Edge).
- Conexión a internet, para cargar Tailwind y Alpine desde CDN.
- **Una** de estas opciones para servir los archivos: la extensión **Live Server** de VS Code, o Python 3.

> **Importante:** no abrir `index.html` con doble clic ni con `start index.html` (`file://`). El navegador bloquea `fetch` sobre archivos locales y los mocks no cargan. Siempre hay que usar un servidor local.

Instalación y ejecución

1. Clonar el repositorio y entrar a la carpeta del frontend:
   ```bash
   git clone https://github.com/ijexu/proyecto-semestral.git
   cd proyecto-semestral
   ```

2. Configurar el backend
Desde la raíz del repositorio:
``` basj
cd backend
npm ci
```

10. Levantar un servidor local con **una** de estas opciones:
   - **Live Server:** abrir la carpeta `frontend` en VS Code, clic derecho sobre `index.html` y elegir *Open with Live Server*.
   - **Python:** ejecutar `python3 -m http.server 5500` dentro de `frontend` y abrir <http://localhost:5500>.
20. Iniciar sesión con una de las credenciales de prueba.

Credenciales de prueba

| Usuario | Contraseña | Saldo inicial |
|---|---|---|
| `usuario` | `1234` | 1000 |
| `camilo` | `abcd1234` | 2500 |

El proyecto no tiene rol de administrador. También se puede crear una cuenta en `register.html` (con 18 años o más; empieza con saldo 0).

Vistas disponibles

| Vista | Archivo | Cómo llegar | Acceso |
|---|---|---|---|
| Iniciar sesión | `index.html` | Página de entrada | Público |
| Registro | `register.html` | Enlace "¡Regístrate!" en el login | Público |
| Inicio: saldo, favoritos y juegos | `main.html` | Se abre al iniciar sesión | Con sesión |
| Fichas e historial | `tokens.html` | Menú lateral → Tokens, o clic en el saldo | Con sesión |
| Configuración y perfil | `config.html` | Menú lateral → Configuración, o clic en la foto de perfil | Con sesión |

Las vistas con sesión redirigen a `index.html` si no hay sesión activa.

Funcionalidades

- **Sesión:** login, cierre de sesión (`config.html` → Cerrar sesión) y protección de vistas privadas.
- **Juegos (`main.html`):** búsqueda por nombre, filtro por categoría (menú desplegable) y orden A-Z / Z-A.
- **Favoritos:** agregar y quitar con la estrella; el cambio se ve al instante y se revierte si la API falla.
- **Fichas (`tokens.html`):** depósito de fichas con actualización inmediata del saldo e historial de movimientos.
- **Perfil (`config.html`):** editar usuario, nombre, apellido, correo y contraseña; ver u ocultar la contraseña; eliminar la cuenta (con confirmación), que borra también sus favoritos y movimientos.
- **Componentes de interfaz:** menú lateral desplegable, menú desplegable de categorías, avisos (toasts) y pestañas Usuario / General en la configuración.
- **Estados de la interfaz en `main.html`:** cargando (skeleton), vacío (sin favoritos o sin resultados, con botón "Limpiar filtros") y error con botón "Reintentar".
- **Persistencia:** los cambios (cuentas, perfil, favoritos, fichas) se mantienen al recargar.

Datos simulados y persistencia

- Los mocks están en `mocks/`: `usuarios.json`, `juegos.json` (12 registros, recurso principal), `favoritos.json` y `movimientos.json`.
- La primera vez que se pide un recurso, `js/api.js` lo carga desde `mocks/` y lo copia a `localStorage` (claves con prefijo `casino_v2_`). Desde entonces se lee y escribe ahí.
- Las vistas **nunca** leen los JSON ni `localStorage` directamente: siempre llaman a las funciones de `js/api.js`.
- Para volver a los datos originales, ejecutar `restablecerDatos()` en la consola del navegador y recargar.

Formato de respuesta

Todas las funciones son asíncronas, simulan una latencia aleatoria de 300 a 800 ms y no lanzan excepciones: devuelven siempre el mismo formato.

```js
{ ok: true,  status: 200, data: { ... }, error: null }
{ ok: false, status: 401, data: null,    error: "Debes iniciar sesión." }
```

Forzar errores

- Agregar `?fallar=1` a la URL de la página (por ejemplo `main.html?fallar=1`): las llamadas fallan con un 500 simulado y se ve el estado de error con "Reintentar".
- O ejecutar `configurarFalla(0.3)` en la consola para que falle el 30 % de las llamadas (`configurarFalla(0)` lo desactiva).

Endpoints simulados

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

Estructura del proyecto

```
proyecto-semestral/
├── README.md
├── .gitignore
├── ia/                    # registro de uso de IA
│   └── README.md
└── frontend/
    ├── index.html  register.html  main.html  tokens.html  config.html
    ├── js/                # api.js (capa de servicios), index.js, register.js,
    │                      # main.js, tokens.js, config.js
    ├── styles/            # index.css, register.css, tokens.css, style.css (config)
    ├── images/
    └── mocks/             # usuarios.json, juegos.json, favoritos.json, movimientos.json
```

Los nombres de archivos y carpetas están en minúscula y coinciden exactamente con las referencias del código (importante en Linux).

Identidad visual

Paleta: `#820000` (rojo oscuro), `#a20e0e` (rojo), `#FF8B8B` (rosa) y `#FFDEDE` (rosa claro), con el fondo `images/backgroundcasinoff.png`. Las vistas se adaptan a móvil con `@media` o con las clases responsivas de Tailwind.

Uso de IA

Se usó IA de forma consultiva. Cada consulta que aportó código, con sus prompts y respuestas completos, está registrada en [`ia/README.md`](ia/README.md). El código incorporado está marcado en los archivos fuente con comentarios `[IA] inicio` y `[IA] fin`.

### Respuesta 2

Te orientaré sección por sección, indicando qué conservar, qué modificar, qué agregar y por qué, sin redactar el README por ti, considerando los avances que hemos trabajado.
1. Revisión general del README
Sección actual	Estado	Acción
Descripción	Actualizada	Conservar
Integrantes	Correcta	Conservar
Tecnologías y librerías	Casi completa	Complementar
Requisitos	Incompleta	Complementar
Instalación y ejecución	Desactualizada	Modificar
Credenciales de prueba	Desactualizada	Modificar
Vistas disponibles	Correcta	Conservar por ahora
Funcionalidades	Incompleta	Complementar
Datos simulados y persistencia	Incompleta	Dividir
Formato de respuesta	Pendiente	Actualizar posteriormente
Forzar errores	Válida en modo simulado	Conservar temporalmente
Endpoints simulados	Pendiente	Actualizar progresivamente
Estructura del proyecto	Desactualizada	Modificar
Identidad visual	Correcta	Conservar
Uso de IA	Conservar	Verificar registros
2. Descripción del proyecto
Tu descripción ya menciona la transición hacia Node.js, Express y una base de datos, además de aclarar que la integración HTTP está pendiente. README(1).md


Solamente te recomendaría especificar:
- Que la base de datos utilizada es SQLite.
- Que Sequelize es el ORM utilizado.
- Que actualmente el frontend y el backend funcionan de manera independiente.
- Que los datos iniciales del backend provienen de los archivos JSON.
No es necesario extender demasiado esta sección. Su finalidad es presentar el proyecto, no explicar su implementación.
3. Integrantes
No necesitas modificar esta sección. Ya contiene los nombres y usuarios de GitHub de ambos integrantes.

Opcionalmente, podrías mencionar la distribución de responsabilidades dentro del proyecto.
4. Tecnologías y librerías
Tu tabla actual incluye las seis dependencias que instalamos mediante npm. README(1).md


Te recomendaría complementar lo siguiente:
Elemento	Qué deberías especificar
Node.js	Versión utilizada durante el desarrollo.
npm	Versión y finalidad como gestor de dependencias.
SQLite	Sistema gestor de base de datos.
sqlite3	Controlador de conexión con SQLite.
Git	Control de versiones.
GitHub	Repositorio remoto.
Puedes separar SQLite de sqlite3, porque no son exactamente lo mismo.

No es necesario incluir cada función de JavaScript utilizada, como Promise.all(), JSON.parse() o async/await, ya que no son librerías independientes.
5. Requisitos
Esta sección responde a la pregunta: ¿qué necesita tener instalado una persona antes de ejecutar el proyecto?
5.1. Programas que debe instalar
Programa	¿Necesario?	Motivo
Node.js	Sí	Ejecutar el backend.
npm	Sí	Instalar dependencias y ejecutar scripts.
Git	Para clonar mediante Git	Descargar el repositorio.
Navegador web	Sí	Acceder al frontend.
Visual Studio Code	Opcional	Editar el proyecto.
Live Server	Opcional	Levantar el frontend.
Python 3	Alternativa a Live Server	Levantar el frontend.
SQLite	No por separado	El proyecto utiliza el paquete sqlite3.
SQLite Viewer	Opcional	Inspeccionar la base de datos.
Postman	Opcional	Probar la API.
Node.js normalmente incluye npm en su instalación oficial.
5.2. ¿Debe instalar Express, Sequelize y las demás librerías individualmente?
No.

Esta es una de las cosas más importantes que debes comprender para documentar la instalación.

Cuando una persona descarga tu repositorio, obtiene el archivo package.json, donde se encuentran declaradas las dependencias.
package.json
Declara las dependencias del proyecto
npm ci
Instala las dependencias utilizando el archivo de bloqueo
Express


Sequelize


sqlite3


bcryptjs


cors


jsonwebtoken



node_modules/
Dependencias instaladas localmente

Por eso no necesitas pedirle al usuario que ejecute seis comandos de instalación diferentes.

También debes especificar la versión de Node.js recomendada y, si es diferente, la versión con la que efectivamente probaste el proyecto. Nosotros hemos utilizado Node.js 26.13.0, aunque la versión recomendada para el curso es Node.js 22. No hemos comprobado todavía que todo funcione con ambas versiones.
6. Instalación y ejecución
Esta es la sección que más necesitas modificar actualmente. Solo explica cómo levantar el frontend, sin mencionar la instalación ni la ejecución del backend. README(1).md


REQUIERE DE CONOCIMIENTO/ESTUDIO — Instalación y ejecución de proyectos Node.js desde un repositorio.

Te recomiendo dividirla en las siguientes subsecciones.
6.1. Clonación del repositorio
Debes indicar:
- URL del repositorio.
- Comando para clonarlo (git clone).
- Comando para ingresar a la carpeta del proyecto (cd).
- Rama que contiene los avances del backend, mientras no estén integrados en main.
Ya tienes prácticamente todo este apartado. Sin embargo, actualmente dices que se debe entrar a la carpeta del frontend cuando el comando realmente entra a la raíz del proyecto.
6.2. Instalación del backend
Debes enseñar al usuario a ingresar a la carpeta backend e instalar las dependencias.

Los comandos que necesitas conocer son:
Comando	Finalidad
cd backend	Entrar a la carpeta del backend.
npm ci	Instalar las dependencias respetando package-lock.json.
npm install	Instalar dependencias y actualizar el archivo de bloqueo si corresponde.
npm list --depth=0	Comprobar las dependencias instaladas.
Recomiendo utilizar npm ci para una instalación desde cero, siempre que tengas package-lock.json actualizado y registrado en Git.
6.3. Configuración de variables de entorno
Recuerda que .env está incluido en .gitignore. Por lo tanto, cuando otra persona clone el repositorio, no recibirá tu archivo .env.

Debes explicarle cómo crear uno a partir de .env.example.
Comando	Sistema
Copy-Item .env.example .env	PowerShell
cp .env.example .env	Linux, macOS o Git Bash
Posteriormente, debes explicar qué valores debe configurar. Esto merece una sección propia, que veremos más adelante.
6.4. Inicialización de la base de datos
Debes explicar:
- Que SQLite no necesita un servidor de base de datos independiente.
- Que el archivo app.sqlite se genera localmente.
- Que los datos iniciales provienen de los JSON del frontend.
- Que el script crea las tablas e inserta los registros.
- Que las contraseñas se almacenan mediante hashes.
El comando que debes documentar es:
npm run sembrar


También debes advertir que ejecutarlo nuevamente elimina y recrea las tablas debido a force: true.

Comprueba que la carpeta backend/datos/ exista después de clonar el repositorio. Git no registra carpetas vacías, por lo que podrías necesitar incluir un .gitkeep o indicar cómo crearla.
6.5. Ejecución del backend
Debes mencionar:
- Desde qué carpeta ejecutar el servidor.
- Qué comando utilizar.
- En qué puerto se ejecuta.
- Cómo comprobar que funciona.
- Cómo detenerlo.
Elemento	Valor actual
Carpeta	backend/
Comando	npm run dev
Dirección	http://localhost:3000
Ruta de prueba	http://localhost:3000/api/salud
Detener servidor	Ctrl + C
La ruta de salud debes documentarla solamente si todavía existe en tu app.js.
6.6. Ejecución del frontend
Puedes conservar las instrucciones que ya tienes sobre Live Server y Python.

Sin embargo, debes aclarar que el frontend se ejecuta en una terminal o proceso diferente al backend.
Terminal 1

Backendcd backend

npm ci

Configurar .env

npm run sembrar

npm run dev

localhost:3000


Terminal 2

Frontendcd frontend

python -m http.server 5500

O utilizar Live Server.

localhost:5500



Actualmente ambos funcionan de manera independiente. Su comunicación HTTP todavía está pendiente.
Ten especial cuidado con los puertos. Si el frontend se ejecuta en el puerto 5500, pero ORIGEN_FRONTEND está configurado en 5173, tendrás problemas de CORS cuando integres las solicitudes HTTP.
7. Credenciales de prueba
Actualmente tu README afirma que el proyecto no tiene administrador. Esto quedó desactualizado después de incorporar la cuenta administrativa al script de siembra. README(1).md


Debes agregar:
- Una columna que indique el rol.
- La cuenta del administrador.
- Sus credenciales de prueba.
- Su saldo inicial.
- Una explicación de que estas cuentas se generan mediante la siembra.
Los datos que definiste en tu código son:
Usuario	Contraseña	Saldo	Rol
usuario	1234	1000	usuario
camilo	abcd1234	2500	usuario
admin	12345678	0	admin
Debes distinguir entre las cuentas disponibles en el frontend simulado y las almacenadas en SQLite.

Todavía no puedes asegurar que sea posible iniciar sesión como administrador desde la interfaz, porque falta implementar e integrar la autenticación.
8. Vistas disponibles
No necesitas realizar modificaciones importantes todavía.

Cuando tu compañero termine la integración, deberás revisar si corresponde agregar información sobre:
- Vistas restringidas.
- Acceso mediante autenticación.
- Funcionalidades exclusivas del administrador.
- Redirecciones ante sesiones inválidas o expiradas.
No documentes vistas que todavía no existen.
9. Funcionalidades
Actualmente describes principalmente las funcionalidades del frontend. README(1).md


Te recomiendo dividir esta sección en tres categorías:
Categoría	Contenido
Frontend	Las funcionalidades que ya tienes documentadas.
Backend	Servidor Express, conexión SQLite, modelos, relaciones, validaciones de modelos, siembra y hashing.
Pendientes	CRUD, autenticación JWT, autorización e integración HTTP.
A medida que avancemos, podrás trasladar funcionalidades desde la categoría de pendientes hacia las implementadas.
10. Datos simulados y persistencia
Tu sección actual solamente explica cómo funciona localStorage. README(1).md


Te recomiendo dividirla en dos subsecciones.
10.1. Persistencia simulada
Conservar la explicación actual mientras el frontend siga utilizando los mocks.
10.2. Persistencia mediante SQLite
Debes explicar:
- Dónde se almacena la base de datos.
- Qué tecnología gestiona las operaciones.
- De dónde provienen los datos iniciales.
- Cómo se inicializa la base de datos.
- Cómo se restablecen los registros originales.
- Por qué el archivo .sqlite no se incluye en Git.
- Cómo se almacenan las contraseñas.
También puedes indicar la cantidad de registros esperados tras una siembra exitosa.
Tabla	Registros esperados
usuarios	3
juegos	12
movimientos	9
favoritos	5
Total	29
11. Formato de respuesta
Tu formato actual corresponde a las respuestas simuladas de api.js.

Cuando implementemos los endpoints reales, deberás documentar:
Tipo de respuesta	Qué documentar
Exitosa	Estructura de los datos devueltos.
Paginada	Datos y metadatos de paginación.
Error	Mensaje de error.
Error de validación	Campos que incumplen las restricciones.
Sin contenido	Respuestas HTTP 204.
Por ahora puedes conservar el formato simulado, indicando explícitamente que pertenece al frontend de la Entrega 2.
12. Forzar errores
Puedes conservar esta sección temporalmente, pero debes aclarar que los mecanismos configurarFalla() y ?fallar=1 pertenecen al modo simulado.

Posteriormente, deberás documentar cómo probar errores reales, por ejemplo:
Código HTTP	Caso de prueba
400	Solicitud incorrecta.
401	Solicitud sin autenticación válida.
403	Usuario sin permisos.
404	Recurso inexistente.
409	Registro duplicado.
422	Datos que incumplen validaciones.
500	Error interno del servidor.
No es necesario provocar artificialmente errores internos en el backend para documentar su manejo.
13. Endpoints simulados
Esta sección deberá experimentar bastantes cambios durante las próximas tareas.

Actualmente tienes documentadas las rutas equivalentes a las funciones simuladas. README(1).md


Cuando implementemos los endpoints reales, la tabla debería incluir las siguientes columnas:
Columna	Finalidad
Método HTTP	GET, POST, PUT, PATCH o DELETE.
Ruta	Dirección del endpoint.
Descripción	Operación que realiza.
Autenticación	Indicar si necesita token.
Rol	Permisos necesarios.
Parámetros	Parámetros de ruta o consulta.
Códigos HTTP	Posibles respuestas.
Deberás prestar especial atención a la ruta simulada /api/perfil/contrasena. Esta no debe trasladarse al backend real, porque las contraseñas no deben poder recuperarse ni exponerse.

Por ahora, conserva la tabla como referencia para la implementación de la API.
14. Estructura del proyecto
Actualmente el árbol de carpetas no incluye el backend. Además, mencionas que todos los archivos están en minúsculas, pero nuestros modelos utilizan nombres como Usuario.js y Juego.js. README(1).md


Debes agregar las carpetas y archivos que efectivamente hayas creado.
Archivo o carpeta	Finalidad que debes explicar
backend/	Contiene el servidor.
package.json	Dependencias y scripts.
package-lock.json	Versiones resueltas de las dependencias.
.env.example	Plantilla de configuración.
datos/	Almacenamiento de SQLite.
scripts/sembrar.js	Inicialización de los datos.
src/servidor.js	Inicio del servidor.
src/app.js	Configuración de Express.
src/db.js	Configuración de Sequelize.
src/modelos/	Definición de modelos.
src/modelos/index.js	Asociaciones entre modelos.
src/rutas/	Definición de endpoints.
src/controladores/	Lógica de las solicitudes.
src/middlewares/	Procesamiento intermedio de solicitudes.
src/utils/	Funciones auxiliares.
No necesitas incluir node_modules/, el archivo .env ni el archivo SQLite generado en el árbol del repositorio.
15. Identidad visual
No necesitas modificar esta sección, porque nuestro trabajo en el backend no ha cambiado la apariencia de la aplicación.
16. Uso de IA
Conserva esta sección, pero comprueba que realmente estés registrando las consultas que han contribuido al desarrollo.

Deberías verificar que:
- Los prompts y respuestas estén registrados.
- El índice de ia/README.md esté actualizado.
- Los fragmentos incorporados estén identificados mediante comentarios.
- Los registros correspondan a las tareas desarrolladas.
17. Nuevas secciones que deberías agregar
Además de modificar las existentes, considero necesario incorporar los siguientes apartados.
17.1. Variables de entorno
Esta sección debería contener una tabla que explique cada variable.
Variable	Qué debes explicar	Valor de referencia
PUERTO	Puerto del servidor.	3000
JWT_SECRETO	Secreto utilizado para firmar tokens.	Generado localmente
JWT_EXPIRA	Tiempo de expiración del token.	2h
ORIGEN_FRONTEND	Origen autorizado por CORS.	http://localhost:5500
El puerto 5500 es un ejemplo que debes ajustar al origen real del frontend.

Nunca debes documentar el valor real de tu secreto JWT.
17.2. Modelos de la base de datos
Esta sección debería explicar los cuatro modelos que desarrollamos.
Modelo	Qué debes documentar
Usuario	Identidad, credenciales, saldo y rol.
Juego	Información del catálogo y apuestas.
Movimiento	Historial de operaciones de fichas.
Favorito	Asociación entre usuarios y juegos.
Para cada modelo deberías mencionar sus atributos principales, claves primarias, claves foráneas y restricciones relevantes.
17.3. Relaciones entre modelos
Puedes utilizar una tabla, una lista o un diagrama entidad-relación.
Relaciones simplificadas de los cuatro modelos del proyecto.
Debes explicar las cuatro relaciones 1:N y la relación N:M entre Usuario y Juego mediante Favorito. También debes mencionar que un movimiento no necesariamente está asociado a un juego.
17.4. Scripts disponibles
Debes documentar los scripts definidos en package.json.
Script	Qué debes explicar
npm run dev	Inicio del servidor y reinicio automático ante cambios.
npm run sembrar	Recreación de tablas e inserción de datos iniciales.



