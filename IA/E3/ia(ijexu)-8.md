- **Fecha:** 2026-16-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** `backend/scripts/sembrar.js`

## Objetivo

Desarrolar siembra.js y aprender la siembra de datos corrrectamente

## Conversación (texto completo, sin editar)

### Prompt 1
Enséñame de manera comprimida los conocimientos necesarios para crear un script de siembra de datos utilizando Node.js, Sequelize y SQLite, incluye cosas como qué es la siembra de datos, lectura de archivos, conversión de archivos JSON, inserciones de muchos datos masivas, etc
### Respuesta 1
Mini clase: siembra de datos con Node.js, Sequelize y SQLite

El objetivo es que seas capaz de crear por tu cuenta un script sembrar.js que lea archivos JSON, transforme su contenido en objetos de JavaScript e inserte los registros correspondientes en una base de datos SQLite mediante Sequelize.
1. ¿Qué es la siembra de datos (seeding)?
La siembra de datos es el proceso de poblar una base de datos con información inicial de manera automatizada.

Se utiliza para incorporar datos de prueba, usuarios predeterminados, catálogos de productos y otros registros necesarios para el funcionamiento inicial de una aplicación.

En tu proyecto, esto corresponde a cargar los datos de usuarios, juegos, favoritos y movimientos.
2. Lectura de archivos con Node.js
Node.js dispone del módulo nativo fs (File System), que permite interactuar con archivos y carpetas. No necesitas instalarlo mediante npm.
import { readFile } from "node:fs/promises";


Para leer un archivo:
const contenido = await readFile("./usuarios.json", "utf8");


Elemento	Significado
readFile()	Lee el contenido de un archivo.
await	Espera a que termine la lectura.
"""./usuarios.json"""	Ruta del archivo.
"""utf8"""	Codificación para obtener texto.
contenido	Variable que almacena el texto leído.
Importante: la ruta relativa se interpreta desde el directorio de trabajo desde el que ejecutas Node.js, no necesariamente desde donde está sembrar.js.
3. JSON y su conversión a JavaScript
JSON es un formato de texto utilizado para almacenar e intercambiar datos.

Por ejemplo, un archivo usuarios.json podría contener:
[
    {
        "id": 1,
        "nombre": "Pedro"
    },
    {
        "id": 2,
        "nombre": "Juan"
    }
]


Al leerlo mediante readFile(), obtienes una cadena de texto, no un arreglo de objetos.

Para convertirlo utilizamos:
const usuarios = JSON.parse(contenido);


Ahora puedes manipular los datos normalmente:
console.log(usuarios[0].nombre);
// Pedro

console.log(usuarios.length);
// 2


Existen dos métodos fundamentales:
Método	Conversión
JSON.parse()	Texto JSON → valor de JavaScript
JSON.stringify()	Valor de JavaScript → texto JSON
Para la siembra necesitaremos principalmente JSON.parse().
4. Funciones asíncronas: async y await
Las operaciones de lectura de archivos y consultas a bases de datos requieren tiempo para completarse.
async function leerUsuarios() {
    const contenido = await readFile(
        "./usuarios.json", "utf8"
    );

    return JSON.parse(contenido);
}


Posteriormente podemos ejecutar la función:
const usuarios = await leerUsuarios();


- async: declara una función asíncrona que devuelve una promesa.
- await: espera a que una promesa se resuelva.
- return: devuelve el resultado de la función.
Como tu proyecto utiliza módulos ES ("type": "module"), también puedes utilizar await fuera de una función, en el nivel superior del archivo.
5. Transformación de datos con map()
No necesariamente los atributos del JSON coincidirán con los atributos definidos en tus modelos de Sequelize.

Supongamos que recibimos:
[
    { "id": 1, "username": "Pedro" },
    { "id": 2, "username": "Juan" }
]


Pero nuestro modelo utiliza el atributo nombre.

Podemos utilizar map():
const datos = usuarios.map(usuario => ({
    id: usuario.id,
    nombre: usuario.username
}));


El resultado será:
[
    { id: 1, nombre: "Pedro" },
    { id: 2, nombre: "Juan" }
]


map() recorre un arreglo y genera uno nuevo transformando cada elemento.

Si los atributos del JSON ya coinciden con los del modelo, no necesitas realizar esta transformación.
6. Métodos fundamentales de Sequelize
Antes de insertar datos, debes conocer los siguientes métodos:
Método	Función
sequelize.authenticate()	Comprueba la conexión.
sequelize.sync()	Crea las tablas que no existen según los modelos registrados.
Modelo.create()	Inserta un registro.
Modelo.bulkCreate()	Inserta múltiples registros.
Modelo.count()	Cuenta los registros.
Modelo.findAll()	Consulta todos los registros.
sequelize.close()	Cierra la conexión.
Inserción individual: create()
await Usuario.create({
    id: 1,
    nombre: "Pedro"
});


Equivalente conceptual en SQL:
INSERT INTO usuarios (id, nombre)
VALUES (1, 'Pedro');


Inserción masiva: bulkCreate()
Permite insertar un arreglo completo de objetos.
const usuarios = [
    { id: 1, nombre: "Pedro" },
    { id: 2, nombre: "Juan" },
    { id: 3, nombre: "Diego" }
];

await Usuario.bulkCreate(usuarios);


Equivalente conceptual en SQL:
INSERT INTO usuarios (id, nombre)
VALUES
    (1, 'Pedro'),
    (2, 'Juan'),
    (3, 'Diego');


Es preferible utilizar bulkCreate() en lugar de ejecutar múltiples inserciones individuales dentro de un ciclo, cuando sea posible.

También puedes activar las validaciones del modelo:
await Usuario.bulkCreate(usuarios, {
    validate: true
});


7. Sincronización de la base de datos
Antes de insertar registros, las tablas deben existir.
await sequelize.sync();


También existe:
await sequelize.sync({ force: true });


La diferencia es importante:
Configuración	Comportamiento
sync()	Crea las tablas faltantes.
sync({ force: true })	Elimina y vuelve a crear las tablas de los modelos registrados.
sync({ alter: true })	Intenta adaptar las tablas a los modelos.
Cuidado: force: true elimina los datos existentes. No debes utilizarlo indiscriminadamente.
8. Orden de inserción y claves foráneas
Si una tabla depende de otra mediante una clave foránea, debes insertar primero los registros de la tabla referenciada.

Por ejemplo, suponiendo que favoritos depende de usuarios y juegos, y movimientos depende de usuarios:
Ejemplo de dependencias entre modelos.
Un posible orden de inserción sería:
await Usuario.bulkCreate(usuarios);
await Juego.bulkCreate(juegos);
await Favorito.bulkCreate(favoritos);
await Movimiento.bulkCreate(movimientos);


De lo contrario, podrías intentar insertar un favorito asociado a un usuario que todavía no existe.
9. Manejo de errores: try, catch y finally
Permite controlar errores durante la ejecución del script.
try {
    await sequelize.authenticate();
    await sequelize.sync();

    await Usuario.bulkCreate(usuarios);

    console.log("Siembra exitosa");

} catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;

} finally {
    await sequelize.close();
}


Bloque	Función
try	Ejecuta las operaciones.
catch	Captura los errores.
finally	Se ejecuta independientemente del resultado.
Utilizamos finally para garantizar que se intente cerrar la conexión a la base de datos.
10. Transacciones
Al igual que con las transacciones en SQL, podemos garantizar que las inserciones se realicen completamente o se reviertan si ocurre un error.
await sequelize.transaction(async (t) => {

    await Usuario.bulkCreate(usuarios, {
        transaction: t
    });

    await Juego.bulkCreate(juegos, {
        transaction: t
    });

});


En esta modalidad, Sequelize administra automáticamente:
- COMMIT: si todas las operaciones terminan correctamente.
- ROLLBACK: si alguna operación lanza un error.
Así evitamos que la base de datos quede sembrada parcialmente.
11. Evitar duplicados
¿Qué ocurre si ejecutamos el script dos veces?

Podríamos generar registros duplicados o errores por claves primarias repetidas.

Una alternativa compatible con SQLite es:
await Usuario.bulkCreate(usuarios, {
    ignoreDuplicates: true
});


Esto permite ignorar determinados conflictos de restricciones de unicidad.

Otra alternativa es verificar si existen registros:
const cantidad = await Usuario.count();

if (cantidad === 0) {
    await Usuario.bulkCreate(usuarios);
}


La segunda alternativa solo siembra una tabla vacía; no completa automáticamente registros faltantes.
12. Ejemplo de un script completo
El siguiente es un ejemplo reducido que reúne los conocimientos anteriores para sembrar una tabla de usuarios.
import { readFile } from "node:fs/promises";
import sequelize from "../src/config/database.js";
import Usuario from "../src/models/Usuario.js";

async function sembrar() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        const contenido = await readFile(
            "./datos/usuarios.json", "utf8"
        );

        const usuarios = JSON.parse(contenido);

        await sequelize.transaction(async (t) => {
            await Usuario.bulkCreate(usuarios, {
                validate: true,
                transaction: t
            });
        });

        console.log("Siembra completada");

    } catch (error) {
        console.error("Error:", error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}

await sembrar();


Las rutas y nombres de modelos son ilustrativos; debes adaptarlos a la estructura real de tu proyecto. Este ejemplo tampoco resuelve por sí solo la ejecución repetida sin duplicados.

En tu package.json ya tienes contemplado un comando de este tipo:
"scripts": {
    "sembrar": "node --env-file=.env scripts/sembrar.js"
}


Por lo tanto, podrás ejecutar el script mediante:
npm run sembrar


13. Resumen de conocimientos necesarios
Lista de aprendizaje
0 de 11
[ ] Comprender qué es la siembra de datos.
[ ] Leer archivos mediante readFile().
[ ] Convertir JSON mediante JSON.parse().
[ ] Utilizar async y await.
[ ] Transformar arreglos mediante map().
[ ] Importar la conexión y los modelos de Sequelize.
[ ] Sincronizar tablas mediante sync().
[ ] Insertar registros mediante bulkCreate().
[ ] Respetar las dependencias entre claves foráneas.
[ ] Controlar errores mediante try, catch y finally.
[ ] Utilizar transacciones y prevenir duplicados.
### Prompt 2
Enséñame de manera comprimida sobre la siembra de datos, como crear o insertar datos en tablas, como contar filas con un filtro, encontrar un dato en especifico, etc.

### Respuesta 2
1. Siembra de datos (seeding)
Consiste en poblar una base de datos con registros iniciales de manera automatizada. Sirve para realizar pruebas y disponer de datos sin tener que ingresarlos manualmente.

El proceso generalmente consiste en:
1. Importar los modelos

2. Leer los archivos JSON

3. Preparar y transformar los datos

4. Crear las tablas

5. Insertar los registros

6. Verificar los resultados

7. Cerrar la conexión


2. Crear tablas con Sequelize
Para crear físicamente las tablas a partir de los modelos definidos:
await sequelize.sync();


Existen tres formas importantes:
Método	Comportamiento
sync()	Crea las tablas que no existen.
sync({ force: true })	Elimina y recrea las tablas.
sync({ alter: true })	Intenta adaptar las tablas a los modelos actuales.
Para la siembra de tu proyecto, el profesor exige:
await sequelize.sync({ force: true });


Cuidado: force: true elimina los datos anteriores. No debe utilizarse cada vez que se inicia el servidor.
3. Insertar un registro: create()
Permite insertar una fila en una tabla.
await Usuario.create({
    nombre: "Pedro",
    apellido: "Soto",
    usuario: "pedro",
    correo: "pedro@ejemplo.cl",
    nacimiento: "2000-05-12",
    contrasena: hash,
    saldo: 1000,
    rol: "usuario"
});


Donde hash debe contener una contraseña previamente procesada con bcrypt.

También podemos almacenar el registro creado:
const usuario = await Usuario.create(datos);

console.log(usuario.id);


Equivalente en SQL:
INSERT INTO usuarios (...) VALUES (...);


4. Insertar múltiples registros: bulkCreate()
Recibe un arreglo de objetos y permite insertar múltiples filas.
await Juego.bulkCreate(juegos);


Donde juegos es un arreglo de objetos que contienen los atributos del modelo.

Para aplicar las validaciones definidas en Sequelize:
await Juego.bulkCreate(juegos, {
    validate: true
});


Método	Argumento
create()	Un objeto
bulkCreate()	Un arreglo de objetos
5. Leer archivos JSON
Node.js proporciona un módulo nativo para leer archivos.
import { readFile } from "node:fs/promises";

const contenido = await readFile(
    "../frontend/mocks/juegos.json",
    "utf8"
);

const juegos = JSON.parse(contenido);

await Juego.bulkCreate(juegos, {
    validate: true
});


- readFile(): lee el archivo.
- utf8: permite obtener su contenido como texto.
- JSON.parse(): transforma el texto JSON en datos JavaScript.
- bulkCreate(): inserta los datos en la tabla.
En este ejemplo, la ruta es relativa al directorio desde el que ejecutas Node.js. Se supone que estás dentro de backend.
6. Contar registros: count()
Contar todas las filas
const cantidad = await Juego.count();


Equivalente en SQL:
SELECT COUNT(*) FROM juegos;


Contar filas con una condición
Utilizamos la propiedad where.
const cantidad = await Juego.count({
    where: {
        tipo: "ruleta"
    }
});


SELECT COUNT(*)
FROM juegos
WHERE tipo = 'ruleta';


Contar filas con múltiples condiciones
const cantidad = await Juego.count({
    where: {
        tipo: "ruleta",
        activo: true
    }
});


Por defecto, las condiciones se combinan mediante un AND.
7. Buscar registros
Sequelize proporciona tres métodos fundamentales.
Método	Resultado
findAll()	Arreglo de registros.
findOne()	Primer registro que cumple la condición o null.
findByPk()	Registro con una clave primaria específica o null.
findAll()
Obtener todos los juegos:
const juegos = await Juego.findAll();


Obtener todos los juegos activos:
const juegos = await Juego.findAll({
    where: {
        activo: true
    }
});


findOne()
Encontrar un usuario específico:
const usuario = await Usuario.findOne({
    where: {
        usuario: "camilo"
    }
});


findByPk()
Encontrar un juego mediante su clave primaria:
const juego = await Juego.findByPk(3);


Es equivalente a:
SELECT * FROM juegos WHERE id = 3;


Si no encontramos el registro, debemos manejar el resultado:
if (juego === null) {
    console.log("Juego no encontrado");
}


8. Operadores de comparación: Op
Para realizar comparaciones distintas de la igualdad, importamos Op.
import { Op } from "sequelize";


Por ejemplo, contar usuarios cuyo saldo sea superior a 1000:
const cantidad = await Usuario.count({
    where: {
        saldo: {
            [Op.gt]: 1000
        }
    }
});


Operadores principales
Sequelize	SQL	Significado
Op.eq	=	Igual
Op.ne	!=	Distinto
Op.gt	>	Mayor
Op.gte	>=	Mayor o igual
Op.lt	<	Menor
Op.lte	<=	Menor o igual
Op.between	BETWEEN	Entre dos valores
Op.in	IN	Pertenece a un conjunto
Op.like	LIKE	Coincidencia de texto
Op.and	AND	Conjunción
Op.or	OR	Disyunción
Ejemplo: buscar usuarios con saldo entre 500 y 2000.
const usuarios = await Usuario.findAll({
    where: {
        saldo: {
            [Op.between]: [500, 2000]
        }
    }
});


Ejemplo: buscar juegos de cartas o ruleta.
const juegos = await Juego.findAll({
    where: {
        tipo: {
            [Op.in]: ["cartas", "ruleta"]
        }
    }
});

### Prompt 3
Entonces si quiero contar cuantos usuarios hay, en sembrar.js (el js destinado a la siembra de datos) hago:
console.log("Usuarios:", await Usuario.count());
### Respuesta 3
¡Exacto! Si sembrar.js está escrito como módulo ES ("type": "module" en package.json) o dentro de una función async, hacer:

JavaScript
console.log("Usuarios:", await Usuario.count());
te imprimirá en consola algo como Usuarios: 5 una vez que se resuelva la promesa.

Dos detalles clave para que funcione sin sorpresas
Contexto async o top-level await:

Como Usuario.count() devuelve una Promise, necesitas await.

En ES Modules (.js con "type": "module" o .mjs) puedes usar await directamente en el nivel superior del archivo.

Si usas CommonJS (require), tendrás que envolverlo dentro de una función async (por ejemplo, al final de tu función de siembra).

Momento de la llamada (antes vs. después de sembrar):

Si lo pones antes de insertar, ves cuántos había previamente.

Si lo pones después de insertar (y dentro de la misma transacción, pasándole { transaction: t }), ves el total actualizado incluyendo los nuevos registros

### Prompt 4
Hice npm run sembrar, salio un error y el count para juegos provoco un error, te pasare el codigo de sembrar.js, orientame sobre los errores y enseñame correctamente para que esos errores no se vuelan a repetir

Codigo sembrar.js:
import { readFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import sequelize from "../src/db.js";

import {
    Usuario,
    Juego,
    Movimiento,
    Favorito
} from "../src/modelos/index.js";

async function leerJSON(nombre) {
    const ruta = new URL(
        `../../frontend/mocks/${nombre}.json`,
        import.meta.url
    );

    const contenido = await readFile(ruta, "utf8");

    return JSON.parse(contenido);
}

async function sembrar() {
    try {
        const usuarios = await leerJSON("usuarios");
        const juegos = await leerJSON("juegos");
        const movimientos = await leerJSON("movimientos");
        const favoritos = await leerJSON("favoritos");

        await sequelize.authenticate();

        await sequelize.sync({ force: true });

        const usuariosPreparados = await Promise.all(
            usuarios.map(async (usuario) => ({
                ...usuario,
                contrasena: await bcrypt.hash(
                    usuario.contrasena, 10
                ),
                rol: "usuario"
            }))
        );

        await Usuario.bulkCreate(usuariosPreparados, {
            validate: true
        });

        await Juego.bulkCreate(juegos, {
            validate: true
        });

        await Movimiento.bulkCreate(movimientos, {
            validate: true
        });

        await Favorito.bulkCreate(favoritos, {
            validate: true
        });

        console.log("Se realizo correctamente");

    } catch (error) {
        console.error("Error:", error);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}

sembrar();

await Usuario.create({
    nombre: "Administrador",
    apellido: "Casino",
    usuario: "admin",
    correo: "admin@ejemplo.cl",
    nacimiento: "2000-01-01",
    contrasena: await bcrypt.hash("12345678", 10),
    saldo: 0,
    rol: "admin"
});

console.log("Usuarios:", await Usuario.count());
console.log("Juegos:", await Juego.count());
console.log("Movimientos:", await Movimiento.count());
console.log("Favoritos:", await Favorito.count());
### Respuesta 4
El problema de tu código está principalmente en el manejo de la asincronía, el orden de ejecución y el ciclo de vida de la conexión a la base de datos.

Tu función leerJSON() está correctamente estructurada, al igual que la lectura de los archivos, la generación de hashes y las inserciones masivas. El problema aparece cuando agregas nuevas operaciones después de llamar a sembrar().

Vamos a analizarlo pedagógicamente para que puedas identificar este tipo de errores por tu cuenta.
1. Errores identificados
Error	Gravedad
Llamar a sembrar() sin esperar su finalización	Alta
Crear el administrador fuera de la función	Alta
Contar registros fuera del flujo de siembra	Alta
Cerrar la conexión mientras pueden existir operaciones pendientes	Alta
Realizar operaciones fuera del try-catch	Alta
Mostrar un mensaje de éxito antes de completar todas las operaciones	Baja
Estos problemas están relacionados entre sí.
2. Primer error: no comprender el alcance de await

Observa esta parte de tu código:
sembrar();

await Usuario.create({
    // Datos del administrador
});


Posiblemente asumiste que JavaScript primero terminaría de ejecutar sembrar() y posteriormente ejecutaría Usuario.create().

Sin embargo, esto no está garantizado.

Una función declarada con async devuelve una promesa. Si la llamas sin await, el código que la llamó puede continuar ejecutándose mientras la función todavía está trabajando.
Ejemplo sencillo
async function proceso() {
    console.log("A");

    await Promise.resolve();

    console.log("B");
}

proceso();

console.log("C");


Resultado:
A
C
B


En cambio, si escribimos:
await proceso();

console.log("C");


Resultado:
A
B
C


Regla fundamental: utilizar await dentro de una función no significa que quien llama a esa función espere automáticamente su finalización.
3. Segundo error: consultar tablas mientras están siendo recreadas
Dentro de sembrar() tienes:
await sequelize.sync({ force: true });


Esta instrucción elimina las tablas existentes y las vuelve a crear.

Pero fuera de la función tienes:
console.log("Usuarios:", await Usuario.count());
console.log("Juegos:", await Juego.count());


Como no esperaste la finalización de sembrar(), ambas secuencias pueden ejecutarse de manera intercalada.
Simulación del problema
Un posible orden de ejecución de tu código.El orden exacto no es determinista. Esta es una secuencia posible que explica el error.
Esto se conoce como condición de carrera (race condition): el resultado de un programa depende del orden en que se completan operaciones concurrentes.

Por eso obtuviste:
Usuarios: 3
SQLITE_ERROR: no such table: juegos


Que aparezcan tres usuarios no garantiza que la siembra haya finalizado correctamente.

El método count() no está mal escrito. Está siendo ejecutado en un momento incorrecto.
4. Tercer error: ciclo de vida de la conexión
REQUIERE DE CONOCIMIENTO/ESTUDIO — Gestión de conexiones a bases de datos.

Dentro de tu función tienes:
finally {
    await sequelize.close();
}


Esto significa que, independientemente de si la siembra termina correctamente o falla, la conexión se cerrará.

El ciclo de vida correcto debería ser:
1. Establecer conexión


2. Crear las tablas


3. Insertar registros


4. Crear administrador


5. Consultar y verificar registros


6. Cerrar conexión



No deberías realizar consultas utilizando esa instancia de Sequelize después de cerrarla.

Por esta razón, simplemente cambiar:
sembrar();


Por:
await sembrar();


No sería suficiente para solucionar tu código. Esperarías correctamente la finalización de la siembra, pero intentarías crear el administrador después de haber cerrado la conexión.
5. Cuarto error: alcance del try-catch
REQUIERE DE CONOCIMIENTO/ESTUDIO — Manejo de excepciones.

Un bloque try-catch protege las operaciones que se ejecutan dentro del try, incluyendo las promesas que esperas mediante await.

Por ejemplo:
try {
    await Juego.count();
} catch (error) {
    console.error(error);
}


En tu código, las consultas están fuera del bloque:
async function sembrar() {
    try {
        // Operaciones protegidas
    } catch (error) {
        console.error(error);
    }
}

sembrar();

// Operación no protegida
await Juego.count();


Si Juego.count() genera un error, el catch de sembrar() no puede capturarlo.

Esto explica por qué apareció en tu terminal:
triggerUncaughtException


6. Quinto error: mensaje de éxito prematuro
Tienes la siguiente instrucción:
console.log("Se realizo correctamente");


Sin embargo, todavía faltan la creación del administrador y la verificación de los registros.

Un mensaje de éxito debe aparecer únicamente cuando todas las operaciones necesarias hayan terminado correctamente.
7. Cómo corregir tu código
No necesitas reescribir todo el archivo. Las importaciones y leerJSON() pueden mantenerse tal como están.

Realiza estas tres modificaciones:

Modificación 1: mueve la creación del administrador inmediatamente después de Usuario.bulkCreate().

Modificación 2: mueve todos los métodos count() después de Favorito.bulkCreate(), pero antes del mensaje de éxito.

Modificación 3: llama a la función mediante await sembrar().

La función corregida quedaría así:
async function sembrar() {
    try {
        const usuarios = await leerJSON("usuarios");
        const juegos = await leerJSON("juegos");
        const movimientos = await leerJSON("movimientos");
        const favoritos = await leerJSON("favoritos");

        await sequelize.authenticate();

        await sequelize.sync({ force: true });

        const usuariosPreparados = await Promise.all(
            usuarios.map(async (usuario) => ({
                ...usuario,
                contrasena: await bcrypt.hash(
                    usuario.contrasena, 10
                ),
                rol: "usuario"
            }))
        );

        await Usuario.bulkCreate(usuariosPreparados, {
            validate: true
        });

        // CORRECCIÓN 1: crear administrador dentro del try
        await Usuario.create({
            nombre: "Administrador",
            apellido: "Casino",
            usuario: "admin",
            correo: "admin@ejemplo.cl",
            nacimiento: "2000-01-01",
            contrasena: await bcrypt.hash("12345678", 10),
            saldo: 0,
            rol: "admin"
        });

        await Juego.bulkCreate(juegos, {
            validate: true
        });

        await Movimiento.bulkCreate(movimientos, {
            validate: true
        });

        await Favorito.bulkCreate(favoritos, {
            validate: true
        });

        // CORRECCIÓN 2: verificar antes de cerrar
        console.log("Usuarios:", await Usuario.count());
        console.log("Juegos:", await Juego.count());
        console.log("Movimientos:", await Movimiento.count());
        console.log("Favoritos:", await Favorito.count());

        console.log("Se realizó correctamente");

    } catch (error) {
        console.error("Error:", error);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}

// CORRECCIÓN 3: esperar la finalización
await sembrar();


Elimina las operaciones que tenías después de la llamada original a sembrar().
8. ¿Qué partes de tu código están bien?
También es importante reconocer las decisiones correctas.
Código	Evaluación
readFile()	Correcto
new URL() e import.meta.url	Correcto
JSON.parse()	Correcto
sequelize.authenticate()	Correcto
sequelize.sync({ force: true })	Correcto para la siembra
Promise.all() con map()	Correcto
bcrypt.hash()	Correcto
bulkCreate()	Correcto
validate: true	Correcto
Orden de inserción de las tablas	Correcto
Sintaxis de count()	Correcto
Ubicación de las últimas operaciones	Incorrecto
9. Buenas prácticas para evitar estos errores
Cuando desarrolles un programa que interactúe con una base de datos, procura seguir estas reglas.
Regla	Motivo
Esperar las operaciones que dependen de otras	Evitar condiciones de carrera.
Centralizar el flujo en una función principal	Controlar el orden de ejecución.
Realizar consultas dentro del try	Capturar posibles errores.
Cerrar la conexión al final	Evitar consultas sobre conexiones cerradas.
Verificar antes de anunciar éxito	No informar resultados incorrectos.
Insertar primero las tablas independientes	Respetar las claves foráneas.
Utilizar transacciones cuando corresponda	Evitar inserciones parcialmente completadas.
Esta última regla todavía no está implementada en nuestro script. La estudiaremos posteriormente, especialmente cuando trabajemos con los depósitos y retiros de tokens.