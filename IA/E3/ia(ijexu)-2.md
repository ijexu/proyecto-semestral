- **Fecha:** 2026-12-08
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** backend

## Objetivo
Aprender sobre como trabajar con Express, aprender cosas como crear un servidor express, crear endpoints, recibir y procesar datos del frontend, utilizar los codigos de estado HTTP, hasta conectar el backend de una pagina web con una base de datos, operaciones CRUD e identificar y corregir errores del backend, realiza un plan compacto de 6 horas aproximadamente, contempla que no aprendere todo de memoria y hare uso de anotaciones

### Prompt 1
Enseñame sobre Express para poder usarlo correctamente
### Respuesta 1
Sí, perfectamente. De hecho, creo que sería mejor detener temporalmente el avance de las 28 tareas y dedicar un tiempo a aprender Express.

Mi intención es que llegues a un punto en el que puedas implementar funcionalidades por tu cuenta y utilizarme principalmente para resolver dudas, revisar código e identificar errores.

No necesitas memorizar la sintaxis, sino comprender la lógica de funcionamiento. En programación es completamente normal consultar documentación y apuntes.

Además, como ya tienes conocimientos de JavaScript, bases de datos, SQL y has trabajado anteriormente con una API en Python, no estarías comenzando desde cero.
Plan de estudio intensivo
Te propongo un curso orientado específicamente a las necesidades de nuestro proyecto, sin estudiar contenidos que no utilizaremos.
Clase	Contenido	Tiempo estimado
1	Fundamentos de Express, HTTP y API REST	25 min
2	Rutas, métodos HTTP, req y res	35 min
3	Parámetros, query y body	30 min
4	CRUD con datos en memoria	40 min
5	Middlewares y manejo de errores	35 min
6	Router, controladores y arquitectura	30 min
7	Funciones asíncronas y manejo de excepciones	30 min
8	Sequelize y conexión con SQLite	45 min
9	Modelos, relaciones y consultas ORM	60 min
10	Validaciones, búsqueda, filtros y paginación	45 min
Total		6 h 15 min

Los tiempos son orientativos. Las primeras siete clases corresponden principalmente a Express y JavaScript; las restantes incorporan Sequelize y bases de datos.
¿Qué deberías ser capaz de hacer al terminar?
Competencias adquiridas

0/11



[ ] Crear un servidor Express desde cero.
[ ] Crear endpoints GET, POST, PUT y DELETE.
[ ] Recibir y procesar datos enviados por el frontend.
[ ] Utilizar correctamente los códigos de estado HTTP.
[ ] Crear middlewares.
[ ] Separar rutas, controladores y modelos.
[ ] Conectar el backend con una base de datos.
[ ] Crear modelos y relaciones mediante Sequelize.
[ ] Realizar operaciones CRUD.
[ ] Implementar búsquedas, filtros y paginación.
[ ] Identificar y corregir errores del backend.

Clase 1 — Fundamentos de Express y API REST
Objetivo: comprender cómo funciona un servidor, cómo se comunica con el frontend y ser capaz de crear tus primeros endpoints sin ayuda.

Te recomiendo escribir los ejemplos en una carpeta de práctica independiente del proyecto semestral. Así podrás experimentar sin afectar el trabajo de tu compañero.
1. Node.js y Express
Primero debemos distinguir estas dos tecnologías.
- Node.js: entorno que permite ejecutar JavaScript fuera del navegador.
- Express: framework que funciona sobre Node.js y facilita la creación de servidores y API.
JavaScript es el lenguaje, Node.js es el entorno de ejecución y Express es la herramienta que utilizamos para desarrollar el servidor.
Node.js
Entorno de ejecuciónExpress
Framework de desarrollo webNuestro backend
Rutas, lógica, autenticación y consultas



Podríamos crear un servidor utilizando únicamente Node.js, pero Express simplifica considerablemente el código necesario.
2. ¿Cómo funciona un servidor?
Un servidor es un programa que permanece ejecutándose, esperando solicitudes de otros programas denominados clientes.

Por ejemplo, cuando un usuario entra a la página principal de tu proyecto y quiere visualizar los juegos disponibles, ocurre lo siguiente:
Cliente
Frontend
Petición HTTPRespuesta HTTP
Servidor
Express

Base de datos



El cliente no necesita saber cómo está construida la base de datos. Solo necesita conocer cómo solicitar la información al servidor.
3. ¿Qué es una API REST?
Una API es una interfaz que permite la comunicación entre programas. REST es un estilo arquitectónico que organiza esa comunicación alrededor de recursos.

Cada recurso puede tener distintas operaciones disponibles a través de HTTP.
Métodos HTTP
Esta tabla es fundamental para tus apuntes.
Método	Propósito	Ejemplo
GET	Obtener información.	Consultar juegos.
POST	Crear un recurso.	Registrar un juego.
PUT	Reemplazar un recurso.	Actualizar un juego completo.
PATCH	Modificar parcialmente un recurso.	Cambiar su estado.
DELETE	Eliminar un recurso.	Eliminar un juego.

Estos métodos se relacionan con las operaciones CRUD que probablemente ya conoces de bases de datos.
CRUD	HTTP	SQL equivalente habitual
Create	POST	INSERT
Read	GET	SELECT
Update	PUT / PATCH	UPDATE
Delete	DELETE	DELETE

No son equivalencias obligatorias, pero representan el uso habitual.
4. ¿Qué es un endpoint?
Un endpoint identifica una operación disponible en nuestra API mediante la combinación de un método HTTP y una ruta.

Por ejemplo:
GET

/api/juegos


GET
Método HTTP: obtener información.
/api/juegos
Ruta: recurso al que queremos acceder.


Podemos tener una misma ruta con diferentes métodos y representar operaciones distintas.
Endpoint	Operación
GET /api/juegos	Obtener todos los juegos.
GET /api/juegos/3	Obtener el juego 3.
POST /api/juegos	Crear un juego.
PUT /api/juegos/3	Actualizar el juego 3.
DELETE /api/juegos/3	Eliminar el juego 3.

5. Crear un servidor Express desde cero
Crea una carpeta de práctica y ábrela en VS Code. En la terminal ejecuta:
npm init -y
npm install express@5
npm pkg set type=module


Crea un archivo llamado servidor.js.

Escribiremos el servidor más sencillo posible:
import express from "express";

const app = express();

app.listen(3000);


¡Eso ya es un servidor!
Explicación línea por línea
Línea 1: importar Express
import express from "express";


Importamos la función proporcionada por la dependencia Express.

Línea 2: crear la aplicación
const app = express();


Ejecutamos la función express(), que devuelve una aplicación Express.

La variable app nos permite acceder a diferentes métodos:
app.get();
app.post();
app.put();
app.delete();
app.use();
app.listen();


Línea 3: iniciar el servidor
app.listen(3000);


Indicamos que el servidor debe escuchar peticiones en el puerto 3000.
¿Qué es un puerto?
Un puerto permite identificar un servicio de red dentro de un equipo.
Tu computador — localhost

5173
Frontend
Vite

3000
Backend
Express



Ambos servidores pueden ejecutarse simultáneamente en el mismo computador porque utilizan puertos diferentes.
6. Crear nuestra primera ruta
Modifiquemos el código anterior:
import express from "express";

const app = express();

app.get("/saludo", (req, res) => {
    res.send("Hola mundo");
});

app.listen(3000);


Aquí aparece una de las estructuras más importantes de Express:
app.get(ruta, funcion);


El primer argumento indica la ruta y el segundo indica qué función ejecutar cuando alguien solicita esa ruta mediante GET.
¿Qué son req y res?
Parámetro	Significado	Responsabilidad
req	Request	Contiene información de la petición.
res	Response	Permite construir y enviar la respuesta.

Express proporciona automáticamente estos dos objetos al ejecutar la función.

La siguiente instrucción:
res.send("Hola mundo");


envía un texto al cliente.

También podríamos escribir la función sin utilizar una función flecha:
app.get("/saludo", function(req, res) {
    res.send("Hola mundo");
});


Ambas versiones cumplen la misma función.
7. Devolver información en formato JSON
Normalmente, una API REST como la de nuestro proyecto devuelve objetos JSON en lugar de texto simple.
app.get("/juego", (req, res) => {
    res.json({
        id: 1,
        nombre: "Blackjack",
        activo: true
    });
});


Express convierte automáticamente el objeto JavaScript en una respuesta JSON.

Puedes probar virtualmente las distintas rutas para entender qué ocurre.
Simulador de peticiones HTTP
GET

localhost:3000/saludo



Respuesta del servidor

200 OK

Hola mundo

Simulación educativa; no realiza peticiones a tu servidor real.
8. Códigos de estado HTTP
Además de devolver información, el servidor debe indicar si la operación fue exitosa o no.
app.get("/juego", (req, res) => {
    res.status(200).json({
        id: 1,
        nombre: "Blackjack"
    });
});


El método status() establece el código de estado HTTP.

Estos son los códigos que más utilizaremos en el proyecto:
Código	Significado
200	Operación exitosa.
201	Recurso creado correctamente.
204	Operación exitosa sin cuerpo de respuesta.
400	Petición mal formada.
401	Usuario no autenticado.
403	Usuario sin permisos suficientes.
404	Recurso no encontrado.
409	Conflicto, por ejemplo un usuario duplicado.
422	Datos que no cumplen las validaciones.
500	Error interno del servidor.

No necesitas memorizarlos todos. Guarda esta tabla en tus apuntes.

Clase 2 — Rutas, métodos HTTP, req y res
Objetivo: aprender a crear endpoints, comprender cómo Express procesa las peticiones y cómo podemos responder al cliente dependiendo de distintas condiciones.

Esta clase será especialmente importante para desarrollar las operaciones CRUD de nuestro proyecto semestral.
1. Recordatorio de la clase anterior
Para crear una aplicación Express utilizamos:
import express from "express";

const app = express();

app.use(express.json());

app.listen(3000);


Sobre esta estructura construiremos las diferentes funcionalidades del backend.
2. Anatomía de una ruta en Express
La estructura general de una ruta es:
app.metodo(ruta, controlador);


Por ejemplo:
app.get("/api/juegos", (req, res) => {
    res.status(200).json({ data: "Juegos disponibles" });
});


app.get("/api/juegos", (req, res) => {    res.status(200).json(...);});

get

Método HTTP que debe utilizar el cliente.

Ruta

Dirección que debe solicitar el cliente.

req, res

Objetos para recibir información y enviar una respuesta.


La función que se ejecuta cuando llega una petición se denomina route handler o manejador de ruta. Posteriormente separaremos estas funciones en archivos llamados controladores.
3. Métodos HTTP en Express
Express proporciona una función para cada uno de los principales métodos HTTP.
Función	Propósito
app.get()	Consultar información.
app.post()	Crear recursos o ejecutar acciones.
app.put()	Reemplazar un recurso.
app.patch()	Modificar parcialmente un recurso.
app.delete()	Eliminar un recurso.
app.all()	Manejar cualquier método HTTP en una ruta.
app.use()	Registrar middlewares o montar routers.

Podemos utilizar la misma dirección para diferentes operaciones.
app.get("/api/juegos", (req, res) => {
    res.send("Consultar juegos");
});

app.post("/api/juegos", (req, res) => {
    res.send("Crear juego");
});

app.delete("/api/juegos", (req, res) => {
    res.send("Eliminar juegos");
});


Express distingue las peticiones utilizando tanto la ruta como el método HTTP.
Simulador de rutas
GET
/api/juegos


GET

/api/juegos




POST

/api/juegos




DELETE

/api/juegos





Respuesta simulada200 OK
Consultar juegos

Observa que si utilizamos PUT, Express no encuentra una ruta que coincida con ese método.
4. El objeto req (Request)
El objeto req contiene la información de la petición que realiza el cliente.

Es uno de los objetos más importantes de Express.
Propiedad	Información que contiene
req.method	Método HTTP utilizado.
req.url	URL de la petición dentro del servidor.
req.path	Ruta solicitada, sin la query string.
req.params	Parámetros dinámicos de la ruta.
req.query	Parámetros de consulta de la URL.
req.body	Cuerpo de la petición.
req.headers	Cabeceras HTTP.

Ejemplo sencillo
app.get("/api/juegos", (req, res) => {

    console.log(req.method);
    console.log(req.path);

    res.status(200).send("Consulta exitosa");
});


Si accedemos desde el navegador a /api/juegos, aparecerá en la terminal:
GET
/api/juegos


La información de req proviene de la petición del cliente. No necesitamos asignarla manualmente.
¿Cuándo utilizaremos cada propiedad?
req.params

GET /api/juegos/5
Obtener el identificador del juego solicitado.
req.query

GET /api/juegos?tipo=cartas
Filtrar los juegos por su tipo.
req.body

POST /api/juegos
{
    "nombre": "Blackjack",
    "tipo": "cartas"
}


Recibir los datos de un nuevo juego.
req.headers

Authorization: Bearer TOKEN
Recibir el token de autenticación del usuario.
Estudiaremos en profundidad params, query y body en la clase 3.
5. El objeto res (Response)
El objeto res permite construir y enviar la respuesta al cliente.

A diferencia de req, que utilizamos principalmente para recibir información, res nos permite decidir qué información devolver.
Principales métodos
Método	Función
res.send()	Enviar texto, objetos u otro contenido.
res.json()	Enviar información en formato JSON.
res.status()	Establecer el código de estado HTTP.
res.sendStatus()	Enviar un código de estado con su respuesta correspondiente.
res.end()	Finalizar la respuesta.
res.redirect()	Redirigir al cliente a otra dirección.
res.set()	Establecer cabeceras HTTP.

Veamos los que más utilizaremos.
5.1. res.send()
Envía contenido al cliente.
app.get("/saludo", (req, res) => {
    res.send("Hola mundo");
});


Respuesta:
Hola mundo


5.2. res.json()
Envía información en formato JSON y establece la cabecera correspondiente al tipo de contenido.
app.get("/api/juegos", (req, res) => {
    res.json({
        id: 1,
        nombre: "Blackjack",
        activo: true
    });
});


Será uno de los métodos que más utilizaremos, porque nuestro frontend necesita recibir información estructurada.
5.3. res.status()
Permite establecer el código de estado HTTP.
res.status(200).json({
    data: "Operación exitosa"
});


Observa que estamos utilizando dos métodos consecutivos. Esto se denomina encadenamiento de métodos (method chaining).
res.status(200).json(datos);


Equivale a:
res.status(200);
res.json(datos);


Importante: res.status() por sí solo no envía ni finaliza la respuesta.
5.4. res.sendStatus()
Establece el código de estado y envía la respuesta inmediatamente.
res.sendStatus(404);


El cliente recibirá un estado 404 y normalmente el texto:
Not Found


Sin embargo, en nuestro proyecto preferiremos:
res.status(404).json({
    error: "Juego no encontrado"
});


Porque necesitamos entregar errores descriptivos en formato JSON.
5.5. res.end()
Finaliza la respuesta sin enviar información adicional cuando lo llamamos sin argumentos.

Por ejemplo, cuando eliminamos correctamente un recurso:
res.status(204).end();


El código 204 indica que la operación fue exitosa, pero no contiene un cuerpo de respuesta.
6. Respuestas condicionales
No todas las peticiones tendrán un resultado exitoso. Nuestro servidor debe ser capaz de tomar decisiones.

Supongamos que tenemos el siguiente juego:
const juego = {
    id: 1,
    nombre: "Blackjack",
    activo: false
};


Creamos un endpoint para consultar su disponibilidad:
app.get("/api/disponibilidad", (req, res) => {

    if (!juego.activo) {
        return res.status(409).json({
            error: "El juego no está disponible"
        });
    }

    res.status(200).json({
        data: juego
    });
});


Aquí utilizamos 409 como ejemplo de un conflicto con el estado actual del recurso.
¿Cómo funciona?

¿Por qué utilizamos return?
Esta es una consideración muy importante.
return res.status(409).json({
    error: "El juego no está disponible"
});


return termina la ejecución de la función, evitando que se intente enviar otra respuesta posteriormente.

Si no lo utilizáramos:
if (!juego.activo) {
    res.status(409).json({
        error: "El juego no está disponible"
    });
}

res.status(200).json({
    data: juego
});


Podríamos obtener el error:
ERR_HTTP_HEADERS_SENT
Cannot set headers after they are sent to the client


Esto sucede porque intentamos responder dos veces a la misma petición.

Regla importante: una petición HTTP debe recibir una única respuesta final.
7. Ejemplo práctico: consultar juegos
Vamos a simular una pequeña base de datos mediante un arreglo de JavaScript.
import express from "express";

const app = express();

app.use(express.json());

const juegos = [
    { id: 1, nombre: "Blackjack", activo: true },
    { id: 2, nombre: "Ruleta", activo: false },
    { id: 3, nombre: "Poker", activo: true }
];

app.get("/api/juegos", (req, res) => {
    res.status(200).json({
        data: juegos
    });
});

app.get("/api/juegos/activos", (req, res) => {

    const activos = juegos.filter(juego => juego.activo);

    res.status(200).json({
        data: activos
    });
});

app.listen(3000);


Concepto nuevo: filter()
Es un método de los arreglos de JavaScript que crea un nuevo arreglo con los elementos que cumplen una condición.
juegos.filter(juego => juego.activo);


En este caso, conserva únicamente los juegos cuya propiedad activo sea verdadera.
Prueba interactiva de los endpoints

GET /api/juegos

GET /api/juegos/activos


200 OK

3 registros
{
  "data": [
    {
      "id": 1,
      "nombre": "Blackjack",
      "activo": true
    },
    {
      "id": 2,
      "nombre": "Ruleta",
      "activo": false
    },
    {
      "id": 3,
      "nombre": "Poker",
      "activo": true
    }
  ]
}


Posteriormente reemplazaremos este arreglo por consultas a SQLite mediante Sequelize. La estructura general de Express seguirá siendo prácticamente la misma.
8. Sintaxis resumida para tus apuntes
// Obtener recursos
app.get("/ruta", (req, res) => {
    res.status(200).json({ data: datos });
});

// Crear recursos
app.post("/ruta", (req, res) => {
    // Lógica de creación
    res.status(201).json({ data: recurso });
});

// Actualizar recursos
app.put("/ruta", (req, res) => {
    // Lógica de actualización
    res.status(200).json({ data: recurso });
});

// Eliminar recursos
app.delete("/ruta", (req, res) => {
    // Lógica de eliminación
    res.status(204).end();
});

// Responder ante un error
return res.status(404).json({
    error: "Recurso no encontrado"
});


Estas son plantillas de sintaxis; todavía no implementan las operaciones reales de creación, actualización o eliminación.

Clase 3 — Parámetros, Query y Body
Objetivo: aprender a recibir información enviada por el cliente y utilizarla para realizar diferentes operaciones en nuestro backend.

En la clase anterior obtuviste las 8 respuestas correctas del cuestionario. Ahora estudiaremos tres propiedades fundamentales de Express que utilizarás constantemente durante el desarrollo del proyecto:
- req.params
- req.query
- req.body
1. Diferencias generales
Hasta ahora, nuestros endpoints devolvían información previamente definida. Sin embargo, necesitamos que el cliente pueda indicar qué información quiere obtener, crear, modificar o eliminar.
Propiedad	Propósito	Ejemplo
req.params	Identificar recursos mediante la ruta.	/api/juegos/5
req.query	Recibir parámetros de consulta.	/api/juegos?tipo=cartas
req.body	Recibir datos en el cuerpo de la petición.	{"nombre":"Poker"}

Las tres propiedades pertenecen al objeto req, porque contienen información proveniente de la petición del cliente.
2. Parámetros de ruta — req.params
Los parámetros de ruta permiten crear rutas dinámicas.

Imagina que tenemos 100 juegos y queremos crear un endpoint para consultar cada uno.

Podríamos hacer esto:
app.get("/api/juegos/1", ...);
app.get("/api/juegos/2", ...);
app.get("/api/juegos/3", ...);


Pero sería completamente impráctico.

En su lugar, Express permite utilizar parámetros dinámicos:
app.get("/api/juegos/:id", (req, res) => {

    const id = req.params.id;

    res.status(200).json({
        data: id
    });
});


¿Qué significa :id?
Los dos puntos indican que esa parte de la ruta es un parámetro dinámico.
Ruta definida en Express/api/juegos/
:id


Petición realizada por el cliente/api/juegos/
5


req.params.id = "5"


El nombre del parámetro lo decides tú. No es obligatorio llamarlo id.
app.get("/api/juegos/:identificador", (req, res) => {

    const id = req.params.identificador;

    res.json({ data: id });
});


Ambos ejemplos cumplen la misma función.
2.1. Conversión de tipos
Una consideración importante es que los parámetros de ruta se reciben como cadenas de texto.
req.params.id; // "5"


Si queremos trabajar con un número, debemos convertirlo:
const id = Number(req.params.id);


Esto es especialmente importante al comparar valores.
"5" === 5;          // false

Number("5") === 5;  // true


El operador === compara tanto el valor como el tipo de dato.
2.2. Ejemplo práctico: buscar un juego por ID
Supongamos que tenemos los siguientes datos:
const juegos = [
    { id: 1, nombre: "Blackjack" },
    { id: 2, nombre: "Ruleta" },
    { id: 3, nombre: "Poker" }
];


Implementamos el endpoint:
app.get("/api/juegos/:id", (req, res) => {

    const id = Number(req.params.id);

    const juego = juegos.find(juego => juego.id === id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    res.status(200).json({
        data: juego
    });
});


Concepto nuevo: find()
El método find() busca el primer elemento de un arreglo que cumple una condición.
juegos.find(juego => juego.id === id);


Si encuentra un elemento, lo devuelve. Si no encuentra ninguno, devuelve undefined.
Método	Resultado
find()	Primer elemento que cumple la condición.
filter()	Arreglo con todos los elementos que cumplen la condición.

Simulación del endpoint
GET

/api/juegos/



Valor recibidoreq.params.id = "{gameId}"

200 OK
{
  "data": {
    "id": 2,
    "nombre": "Ruleta"
  }
}

Prueba con los identificadores 1, 2, 3 y 8.
2.3. Múltiples parámetros
También podemos recibir más de un parámetro en una misma ruta.
app.get("/api/usuarios/:usuarioId/juegos/:juegoId", (req, res) => {

    const usuarioId = Number(req.params.usuarioId);
    const juegoId = Number(req.params.juegoId);

    res.json({
        data: {
            usuarioId,
            juegoId
        }
    });
});


Si el cliente solicita:
GET /api/usuarios/4/juegos/8


Express interpretará:
req.params = {
    usuarioId: "4",
    juegoId: "8"
};


Esto será útil para implementar las rutas anidadas exigidas en nuestro proyecto.
3. Parámetros de consulta — req.query
Los parámetros de consulta permiten enviar información adicional mediante la URL sin modificar la ruta principal.

Se utilizan habitualmente para búsquedas, filtros, ordenamiento y paginación.

Por ejemplo:
GET /api/juegos?tipo=cartas


/api/juegos

?

tipo

=

cartas


? Inicia los parámetros de consulta.

tipo Nombre del parámetro.

cartas Valor del parámetro.


3.1. Recibir un parámetro de consulta
app.get("/api/juegos", (req, res) => {

    const tipo = req.query.tipo;

    res.json({
        data: tipo
    });
});


Observa que no necesitamos escribir :tipo en la definición de la ruta.

Express interpreta automáticamente los parámetros ubicados después del signo ?.
3.2. Múltiples parámetros
Para separar varios parámetros utilizamos &.
GET /api/juegos?tipo=cartas&pagina=2&limite=10


Express obtiene:
req.query = {
    tipo: "cartas",
    pagina: "2",
    limite: "10"
};


Podemos acceder individualmente a cada propiedad:
const tipo = req.query.tipo;
const pagina = Number(req.query.pagina);
const limite = Number(req.query.limite);


3.3. Ejemplo práctico: filtrar juegos
const juegos = [
    { id: 1, nombre: "Blackjack", tipo: "cartas" },
    { id: 2, nombre: "Ruleta", tipo: "ruleta" },
    { id: 3, nombre: "Poker", tipo: "cartas" },
    { id: 4, nombre: "Dados", tipo: "dados" }
];


Creamos un endpoint que permita consultar todos los juegos o filtrarlos opcionalmente.
app.get("/api/juegos", (req, res) => {

    const tipo = req.query.tipo;

    let resultado = juegos;

    if (tipo) {
        resultado = juegos.filter(juego => juego.tipo === tipo);
    }

    res.status(200).json({
        data: resultado
    });
});


Explicación
let resultado = juegos;


Inicialmente consideramos todos los juegos.
if (tipo)


Comprobamos si el cliente proporcionó un tipo de juego.
resultado = juegos.filter(juego => juego.tipo === tipo);


Si proporcionó un tipo, conservamos únicamente los juegos que coinciden.
Simulación de filtros
Tipo de juego
Todos

Cartas

Ruleta

Dados

GET  /api/juegos
200 OK

4 resultados
Blackjack
cartas
ID: 1
Ruleta
ruleta
ID: 2
Poker
cartas
ID: 3
Dados
dados
ID: 4

{
  "data": [
    {
      "id": 1,
      "nombre": "Blackjack",
      "tipo": "cartas"
    },
    {
      "id": 2,
      "nombre": "Ruleta",
      "tipo": "ruleta"
    },
    {
      "id": 3,
      "nombre": "Poker",
      "tipo": "cartas"
    },
    {
      "id": 4,
      "nombre": "Dados",
      "tipo": "dados"
    }
  ]
}

Importante: si ningún juego cumple el filtro, normalmente devolveremos un arreglo vacío con estado 200, no un error 404. La colección existe, simplemente no contiene resultados que coincidan.
4. Cuerpo de la petición — req.body
Hasta ahora hemos enviado información mediante la URL. Sin embargo, cuando queremos crear o actualizar recursos, necesitamos enviar datos más complejos.

Por ejemplo, para registrar un juego:
{
    "nombre": "Blackjack",
    "tipo": "cartas",
    "apuestaMinima": 100,
    "apuestaMaxima": 5000,
    "activo": true
}


Estos datos se envían normalmente en el cuerpo de la petición HTTP.
4.1. Configuración necesaria
Para interpretar cuerpos en formato JSON debemos utilizar:
app.use(express.json());


Este es el middleware que incorporamos anteriormente en app.js.

Sin él, Express no interpretará automáticamente el cuerpo JSON de la petición.
4.2. Recibir los datos
app.post("/api/juegos", (req, res) => {

    const nombre = req.body.nombre;
    const tipo = req.body.tipo;

    res.status(200).json({
        data: {
            nombre: nombre,
            tipo: tipo
        }
    });
});


Este ejemplo únicamente recibe y devuelve los datos. Todavía no crea ningún recurso.
4.3. Desestructuración de objetos
JavaScript permite extraer varias propiedades de un objeto mediante una sintaxis más corta.

En lugar de escribir:
const nombre = req.body.nombre;
const tipo = req.body.tipo;
const activo = req.body.activo;


Podemos escribir:
const { nombre, tipo, activo } = req.body;


Esto se denomina desestructuración de objetos.

También podemos simplificar la creación de objetos cuando las propiedades tienen el mismo nombre que las variables.
const juego = {
    nombre: nombre,
    tipo: tipo,
    activo: activo
};


Equivale a:
const juego = {
    nombre,
    tipo,
    activo
};


Utilizaremos frecuentemente ambas características de JavaScript.
5. Ejemplo práctico: crear un juego
Ahora sí realizaremos una operación de creación.
app.post("/api/juegos", (req, res) => {

    const { nombre, tipo } = req.body ?? {};

    if (!nombre || !tipo) {
        return res.status(422).json({
            error: "Faltan datos obligatorios"
        });
    }

    const nuevoJuego = {
        id: juegos.length + 1,
        nombre,
        tipo
    };

    juegos.push(nuevoJuego);

    res.status(201).json({
        data: nuevoJuego
    });
});


Conceptos nuevos
Instrucción	Función
req.body ?? {}	Utiliza un objeto vacío si el cuerpo es null o undefined.
!nombre	Comprueba si el nombre tiene un valor falso o vacío.
\|\|	Operador lógico OR (o).
juegos.length	Cantidad de elementos del arreglo.
juegos.push()	Agrega un elemento al arreglo.
201	Indica que un recurso fue creado correctamente.
422	Indica que los datos no cumplen las condiciones requeridas.

La validación y la generación del ID son simplificadas para este ejercicio. En el proyecto utilizaremos validaciones más completas y dejaremos que la base de datos genere los identificadores.
Simulación de una petición POST
POST

/api/juegos

Nombre
TipoCartas
Cuerpo de la petición (req.body){
  "nombre": "Poker",
  "tipo": "cartas"
}

Enviar petición POST
Registros almacenados en memoria (2)
#1Blackjack

cartas
#2Ruleta

ruleta
Reiniciar simulaciónSimulación educativa. No modifica tu backend real.
6. ¿Cómo probar POST desde nuestro computador?
Cuando escribimos una dirección en el navegador, normalmente realizamos una petición GET. Para probar POST, PUT, PATCH o DELETE necesitamos otra herramienta.

Para nuestro proyecto podemos utilizar archivos .http mediante la extensión REST Client de VS Code.

Instala la extensión desde la sección de extensiones de VS Code y crea un archivo llamado peticiones.http.

Escribe:
Consultar todos los juegos
GET http://localhost:3000/api/juegos

Consultar un juego
GET http://localhost:3000/api/juegos/2

Filtrar juegos
GET http://localhost:3000/api/juegos?tipo=cartas

Crear un juego
POST http://localhost:3000/api/juegos
Content-Type: application/json

{
    "nombre": "Poker",
    "tipo": "cartas"
}


¿Qué significa Content-Type?
Es una cabecera HTTP que indica el formato de los datos enviados.
Content-Type: application/json


Le informa al servidor que el cuerpo de la petición contiene datos JSON.

Los símbolos ### permiten separar las diferentes peticiones dentro del archivo.

Con el servidor ejecutándose, presiona Send Request sobre la petición que quieras probar.

Además de servirnos para aprender, este archivo será útil para las pruebas de nuestra entrega semestral.
7. Combinar Params, Query y Body
Las tres propiedades pueden utilizarse simultáneamente.

Supongamos la siguiente petición:
PUT /api/juegos/3?notificar=true
Content-Type: application/json

{
    "nombre": "Nuevo Poker",
    "tipo": "cartas"
}


PUT /api/juegos/

3

?notificar=true

{
  "nombre": "Nuevo Poker",
  "tipo": "cartas"
}

req.params

id: "3"
¿Qué recurso queremos modificar?
req.query

notificar: "true"
¿Qué opciones adicionales solicitamos?
req.body

nombre: "Nuevo Poker"

tipo: "cartas"
¿Qué información queremos modificar?

El código correspondiente para recibir estos datos sería:
app.put("/api/juegos/:id", (req, res) => {

    const id = Number(req.params.id);

    const notificar = req.query.notificar === "true";

    const { nombre, tipo } = req.body;

    // Lógica de actualización
});


Observa que para convertir "true" a un booleano utilizamos una comparación.

No conviene utilizar Boolean(req.query.notificar), porque incluso la cadena "false" se convertiría en true al no estar vacía.

8. Resumen para tus apuntes
Característica	Params	Query	Body
Propiedad	req.params	req.query	req.body
Ubicación	Ruta	URL después de ?	Cuerpo HTTP
Uso habitual	Identificadores	Filtros y opciones	Creación y actualización
Sintaxis	/:id	?tipo=cartas	JSON
Requiere express.json() para JSON	No	No	Sí
Valores simples recibidos	Texto	Habitualmente texto	Según el JSON

Formulario de sintaxis
// PARAMS
app.get("/api/juegos/:id", (req, res) => {
    const id = Number(req.params.id);
});

// QUERY
app.get("/api/juegos", (req, res) => {
    const tipo = req.query.tipo;
    const pagina = Number(req.query.pagina || 1);
});

// BODY
app.post("/api/juegos", (req, res) => {
    const { nombre, tipo } = req.body;
});


Estas son plantillas para extraer información; recuerda que cada endpoint completo debe enviar una respuesta.

sigamos, hazlas mas resumidas
Clase 4 — CRUD con datos en memoria
Objetivo: implementar las cuatro operaciones fundamentales de una API utilizando Express y arreglos de JavaScript.

1. ¿Qué es CRUD?
Operación

HTTP

SQL

JavaScript (arreglos)

Create

POST

INSERT

push()

Read

GET

SELECT

find(), filter()

Update

PUT / PATCH

UPDATE

Modificar propiedades

Delete

DELETE

DELETE

splice()

Utilizaremos un arreglo como base de datos temporal.

const juegos = [
    { id: 1, nombre: "Poker", tipo: "cartas" },
    { id: 2, nombre: "Ruleta", tipo: "ruleta" }
];

let siguienteId = 3;

2. READ — Consultar recursos
Consultar todos los juegos
app.get("/api/juegos", (req, res) => {
    res.status(200).json({ data: juegos });
});

Consultar un juego específico
app.get("/api/juegos/:id", (req, res) => {

    const id = Number(req.params.id);
    const juego = juegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    res.status(200).json({ data: juego });
});

Conceptos utilizados:

req.params.id: obtiene el identificador solicitado.

find(): busca el primer elemento que cumple la condición.

return: termina la función y evita enviar dos respuestas.

3. CREATE — Crear recursos
app.post("/api/juegos", (req, res) => {

    const { nombre, tipo } = req.body ?? {};

    if (!nombre || !tipo) {
        return res.status(422).json({
            error: "Faltan datos obligatorios"
        });
    }

    const nuevoJuego = {
        id: siguienteId++,
        nombre,
        tipo
    };

    juegos.push(nuevoJuego);

    res.status(201).json({ data: nuevoJuego });
});

Conceptos nuevos:

siguienteId++: utiliza el identificador actual y posteriormente lo incrementa.

push(): agrega un elemento al final del arreglo.

201: indica que el recurso fue creado correctamente.

Utilizamos un contador en lugar de juegos.length + 1 para evitar identificadores duplicados después de eliminar registros.

4. UPDATE — Actualizar recursos
app.put("/api/juegos/:id", (req, res) => {

    const id = Number(req.params.id);
    const juego = juegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    const { nombre, tipo } = req.body ?? {};

    if (!nombre || !tipo) {
        return res.status(422).json({
            error: "Faltan datos obligatorios"
        });
    }

    juego.nombre = nombre;
    juego.tipo = tipo;

    res.status(200).json({ data: juego });
});

Primero buscamos el recurso, comprobamos que exista, validamos los datos y finalmente modificamos sus propiedades.

Diferencia entre PUT y PATCH
PUT

PATCH

Reemplaza la representación del recurso.

Modifica parcialmente el recurso.

En nuestro ejemplo requiere nombre y tipo.

Podría recibir únicamente el nombre.

5. DELETE — Eliminar recursos
app.delete("/api/juegos/:id", (req, res) => {

    const id = Number(req.params.id);
    const indice = juegos.findIndex(j => j.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    juegos.splice(indice, 1);

    res.status(204).end();
});

Conceptos nuevos:

Función

Propósito

findIndex()

Busca la posición de un elemento. Devuelve -1 si no existe.

splice(indice, 1)

Elimina un elemento desde la posición indicada.

res.status(204).end()

Confirma la operación sin enviar un cuerpo de respuesta.

6. Simulador de CRUD
Prueba las cuatro operaciones y observa cómo cambia el arreglo.

GET
/api/juegos

Datos almacenados

ID

Nombre

Tipo

1	Poker	cartas
2	Ruleta	ruleta
Simulación educativa, independiente de tu servidor real.
7. Resumen para tus apuntes
La lógica general de un CRUD es:

1. Recibir la petición HTTP

2. Extraer información de req

3. Buscar el recurso si corresponde

4. Validar los datos

5. Ejecutar la operación

6. Enviar la respuesta mediante res

En nuestro proyecto reemplazaremos los métodos de arreglos por métodos de Sequelize:

Arreglos               Sequelize

push()                 create()

Consultar arreglo      indAll()

find() por ID          findByPk()

Modificar propiedades  update()

splice()               destroy()

Clase 5 — Middlewares y manejo de errores
Objetivo: aprender a interceptar peticiones, reutilizar código y gestionar errores de manera centralizada.
1. ¿Qué es un middleware?
Un middleware es una función que se ejecuta durante el procesamiento de una petición HTTP.

Puede consultar información, modificar la petición, validar datos, enviar una respuesta o permitir que continúe la ejecución.
Petición del cliente
GET /api/juegos

Middleware 1
Verificar autenticación
next()
Middleware 2
Verificar permisos
next()
Controlador
Ejecutar la operación solicitada

Respuesta al cliente


Ya hemos utilizado dos middlewares en nuestro proyecto:
app.use(express.json());
app.use(cors());


2. Crear un middleware
La estructura básica es:
function miMiddleware(req, res, next) {
    // Instrucciones
    next();
}


Parámetro	Función
req	Recibir información de la petición.
res	Enviar una respuesta.
next	Continuar hacia la siguiente función.

Por ejemplo, podemos crear un middleware que registre las peticiones en la terminal:
function registrarPeticion(req, res, next) {

    console.log(req.method, req.path);

    next();
}

app.use(registrarPeticion);


Si recibimos una petición, aparecerá:
GET /api/juegos


¿Qué pasa si no utilizamos next()?

Si tampoco enviamos una respuesta mediante res, la petición quedará esperando.
3. Middleware global y específico
Middleware global
Se aplica a las peticiones que pasan por ese punto de la aplicación.
app.use(registrarPeticion);


Middleware específico
Se aplica a una ruta determinada.
app.post("/api/juegos", validarJuego, (req, res) => {

    res.status(200).json({
        data: "Datos válidos"
    });

});


En este caso, validarJuego se ejecutará antes del manejador de la ruta.

También podemos utilizar varios middlewares:
app.post(
    "/api/juegos",
    autenticar,
    verificarAdmin,
    validarJuego,
    crearJuego
);


Express los ejecutará en orden, siempre que cada uno permita continuar.
4. Middleware de validación
En la clase anterior validábamos los datos dentro de cada endpoint. Podemos separar esa responsabilidad.
function validarJuego(req, res, next) {

    const { nombre, tipo } = req.body ?? {};

    if (!nombre || !tipo) {
        return res.status(422).json({
            error: "Faltan datos obligatorios"
        });
    }

    next();
}


Ahora podemos reutilizarlo:
app.post("/api/juegos", validarJuego, crearJuego);

app.put("/api/juegos/:id", validarJuego, actualizarJuego);


De esta manera evitamos repetir la misma validación.
Simulación
POST /api/juegosNombre
Tipo
Enviar petición
5. Manejo de errores
Express permite crear un middleware especial para centralizar los errores inesperados.
function manejarErrores(err, req, res, next) {

    console.error(err.message);

    res.status(500).json({
        error: "Error interno del servidor"
    });
}


Observa que recibe cuatro parámetros, a diferencia de un middleware normal.

Para registrarlo utilizamos:
app.use(manejarErrores);


Debemos colocarlo después de las rutas.
¿Cómo enviamos un error al middleware?
Mediante next(err):
app.get("/api/juegos", (req, res, next) => {

    try {
        // Operación que podría fallar

        throw new Error("Error de conexión");

    } catch (err) {
        next(err);
    }
});


Instrucción	Función
try	Ejecuta código que podría fallar.
throw	Lanza un error.
catch	Captura el error.
next(err)	Transfiere el error al middleware de errores.
err.message	Obtiene el mensaje del error.

En Express 5, los errores lanzados en manejadores síncronos y las promesas rechazadas que estos retornan también se transfieren automáticamente al manejo de errores.
6. Manejar rutas inexistentes
Podemos configurar una respuesta personalizada cuando ninguna ruta coincide con la petición.
app.use((req, res) => {

    res.status(404).json({
        error: "Ruta no encontrada"
    });

});


Este middleware debe ubicarse después de las rutas existentes.
7. Orden correcto de app.js
El orden de los middlewares importa.
import express from "express";

const app = express();

// 1. Middlewares generales
app.use(express.json());

// 2. Rutas
app.get("/api/salud", (req, res) => {
    res.json({ data: "Servidor funcionando" });
});

// 3. Rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});

// 4. Manejo de errores
app.use((err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    console.error(err.message);

    res.status(500).json({
        error: "Error interno del servidor"
    });
});

export default app;


Este es un ejemplo educativo simplificado. En nuestro proyecto conservaremos CORS y posteriormente distinguiremos los diferentes tipos de errores, en lugar de responder siempre con 500.
8. Resumen para tus apuntes
Sintaxis	                 Función
app.use(middleware)	         Registrar un middleware.
next()	                     Continuar la ejecución.
next(err)	                 Transferir un error.
(req, res, next)	         Middleware normal.
(err, req, res, next)	     Middleware de errores.
return res.status().json()	 Responder y terminar la función actual.

Clase 6 — Router, controladores y arquitectura
Objetivo: aprender a organizar un backend para evitar que todo el código termine dentro de app.js.

Esta clase te permitirá comprender la estructura de carpetas que creamos en nuestro proyecto semestral.
1. Separación de responsabilidades
En lugar de escribir todas las rutas, validaciones y consultas en un mismo archivo, dividimos el código según su responsabilidad.
Cliente (Frontend)
Realiza una petición HTTP


Rutas (Router)
Determinan qué función ejecutar


Middlewares
Validan datos, autenticación y permisos


Controladores
Gestionan la operación y la respuesta


Modelos
Representan los datos y permiten consultarlos


Base de datos
Almacena la información


2. Express Router
express.Router() permite agrupar rutas relacionadas y separarlas de la aplicación principal.

Por ejemplo, dentro de rutas/juegos.js:
import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.json({ data: "Todos los juegos" });
});

router.get("/:id", (req, res) => {
    res.json({ data: req.params.id });
});

export default router;


Funciona de manera similar a app, pero está pensado para organizar grupos de rutas.
¿Cómo conectamos el Router con Express?
En app.js:
import express from "express";
import rutasJuegos from "./rutas/juegos.js";

const app = express();

app.use(express.json());

app.use("/api/juegos", rutasJuegos);

export default app;


La instrucción:
app.use("/api/juegos", rutasJuegos);


establece un prefijo común para todas las rutas del router.
Prefijo en app.js	Ruta del router	Ruta definitiva
/api/juegos	/	/api/juegos
/api/juegos	/:id	/api/juegos/:id
/api/juegos	/activos	/api/juegos/activos

Así evitamos repetir /api/juegos constantemente.
3. Controladores
Un controlador es una función encargada de gestionar la operación solicitada y responder al cliente.

En lugar de escribir la lógica directamente dentro de router.get(), la trasladamos a otro archivo.

Archivo: controladores/juegos.js
const juegos = [
    { id: 1, nombre: "Poker" },
    { id: 2, nombre: "Ruleta" }
];

export function obtenerJuegos(req, res) {
    res.status(200).json({ data: juegos });
}

export function obtenerJuego(req, res) {

    const id = Number(req.params.id);
    const juego = juegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    res.status(200).json({ data: juego });
}


Concepto nuevo: exportaciones nombradas
export function obtenerJuegos(req, res) {
    // Código
}


Permite utilizar esa función desde otros archivos mediante:
import { obtenerJuegos } from "./archivo.js";


A diferencia de export default, podemos tener múltiples exportaciones nombradas en un mismo archivo.
4. Conectar rutas y controladores
Ahora nuestro archivo rutas/juegos.js será mucho más sencillo.
import express from "express";

import {
    obtenerJuegos,
    obtenerJuego
} from "../controladores/juegos.js";

const router = express.Router();

router.get("/", obtenerJuegos);
router.get("/:id", obtenerJuego);

export default router;


Importante: escribimos obtenerJuegos, no obtenerJuegos().

Estamos entregando la función a Express para que la ejecute cuando reciba una petición.
5. Incorporar middlewares
Podemos combinar todo lo aprendido:
router.post("/", autenticar, validarJuego, crearJuego);


POST /api/juegos
Petición
Router
autenticar
Comprueba la identidad
next()
validarJuego
Comprueba los datos
next()
crearJuego
Crea el recurso y responde

Las funciones de autenticación, validación y creación tendrían que estar previamente definidas e importadas.
6. Arquitectura de nuestro proyecto
Ahora puedes comprender mejor para qué sirve cada carpeta que creamos.
 backend/

 src/

servidor.js
Inicia el servidor

app.js
Configura Express y conecta las rutas

db.js
Configura la conexión a la base de datos

rutas/
Define los endpoints

controladores/
Gestiona las operaciones

modelos/
Representa las entidades de la base de datos

middlewares/
Intercepta y procesa peticiones

utils/
Funciones auxiliares reutilizables


datos/Archivo de SQLite


scripts/Automatización y poblamiento de datos




Esta arquitectura es una forma de organizar el proyecto, no una obligación impuesta por Express. Los ejemplos de esta clase todavía utilizan arreglos en memoria.
7. Resumen de sintaxis
Instrucción	                    Función
express.Router()	            Crear un router independiente.
router.get()	                Definir una ruta GET.
router.post()	                Definir una ruta POST.
app.use("/api/juegos", router)	Montar un router con un prefijo.
export default	                Exportación predeterminada.
export function	                Exportación nombrada de una función.
../	                            Acceder a la carpeta superior.
./                            	Acceder desde la carpeta actual.