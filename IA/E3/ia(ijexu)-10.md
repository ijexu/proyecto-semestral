- **Fecha:** 2026-17-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** `src/juego.js`, `src/controladores/juegos.js`, `src/rutas/juegos.js`, `app.js`

## Objetivo

Desarrollar el CRUD

## Conversación (texto completo, sin editar)

### Prompt 1
Enseñame de manera comprimida como Implementar CRUD utilizando Node.js, Express, Sequelize y SQL, explica los controladores, consultas, modelos, etc. 
### Respuesta 1
Mini curso: CRUD con Node.js, Express y Sequelize

Utilizaremos como ejemplo una API de productos, para que posteriormente puedas aplicar los conocimientos al recurso Juego de tu proyecto.
1. ¿Qué es un CRUD?
Es el conjunto de cuatro operaciones fundamentales que permiten gestionar los registros de una base de datos.
Operación	HTTP	SQL	Sequelize
Create	POST	INSERT	create()
Read	GET	SELECT	findAll(), findByPk()
Update	PUT / PATCH	UPDATE	update()
Delete	DELETE	DELETE	destroy()
Aunque son cuatro operaciones, normalmente implementamos cinco endpoints, porque la lectura puede ser individual o múltiple.
2. Arquitectura del backend
Cliente
GET /api/productos/3
Express — app.js
Recibe la solicitud HTTP
Router — rutas/productos.js
Identifica la ruta y el controlador
Controlador — controladores/productos.js
Procesa la solicitud y consulta el modelo
Modelo — modelos/Producto.js
Representa la tabla y permite operar sobre ella
Base de datos SQL
Ejecuta la consulta y devuelve los datos

Cada archivo tiene una responsabilidad diferente.
Componente	Responsabilidad
db.js	Configurar la conexión a la base de datos.
Modelo	Definir atributos, restricciones y operaciones sobre una tabla.
Controlador	Gestionar la lógica de una solicitud.
Router	Asociar métodos y rutas HTTP con controladores.
app.js	Configurar Express y registrar los routers.
servidor.js	Iniciar el servidor.
3. Modelos
Un modelo es una representación de una tabla de la base de datos mediante Sequelize.

Archivo: modelos/Producto.js
import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Producto = sequelize.define("Producto", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    precio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 0 }
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false,
        validate: { min: 0 }
    }
}, {
    tableName: "productos",
    timestamps: false
});

export default Producto;


El modelo permite realizar operaciones sin escribir directamente las consultas SQL.

Por ejemplo:
await Producto.findAll();


Equivale aproximadamente a:
SELECT * FROM productos;


Recuerda que definir un modelo no crea automáticamente la tabla. Esta debe existir previamente o crearse mediante sequelize.sync().
4. Consultas mediante Sequelize
Estos son los métodos que debes dominar.
4.1. findAll() — Obtener múltiples registros
const productos = await Producto.findAll();


Devuelve un arreglo de instancias del modelo.

También permite aplicar condiciones:
const productos = await Producto.findAll({
    where: {
        stock: 10
    }
});


SELECT * FROM productos
WHERE stock = 10;


Si no encuentra registros, devuelve [].
4.2. findByPk() — Buscar por clave primaria
const producto = await Producto.findByPk(3);


SELECT * FROM productos
WHERE id = 3;


Devuelve una instancia del modelo o null si no existe.
4.3. findOne() — Buscar un registro
const producto = await Producto.findOne({
    where: {
        nombre: "Teclado"
    }
});


SELECT * FROM productos
WHERE nombre = 'Teclado'
LIMIT 1;


A diferencia de findByPk(), permite buscar mediante otros atributos.
4.4. create() — Insertar un registro
const producto = await Producto.create({
    nombre: "Teclado",
    precio: 15000,
    stock: 20
});


INSERT INTO productos (nombre, precio, stock)
VALUES ('Teclado', 15000, 20);


Devuelve la instancia del registro creado, incluyendo su ID generado.
4.5. update() — Actualizar registros
await Producto.update(
    { precio: 20000 },
    { where: { id: 3 } }
);


UPDATE productos
SET precio = 20000
WHERE id = 3;


Recibe dos argumentos: los valores nuevos y las opciones que determinan qué registros modificar.

En SQLite devuelve un arreglo cuyo primer elemento representa la cantidad de registros afectados.
4.6. destroy() — Eliminar registros
await Producto.destroy({
    where: {
        id: 3
    }
});


DELETE FROM productos
WHERE id = 3;


Devuelve la cantidad de registros eliminados.
Resumen de valores retornados
Método	Retorno
findAll()	Arreglo de registros
findByPk()	Instancia o null
findOne()	Instancia o null
create()	Instancia creada
update()	Arreglo con cantidad afectada, en SQLite
destroy()	Cantidad eliminada
count()	Cantidad de registros
5. Métodos del modelo vs. métodos de instancia
Esta diferencia es especialmente importante al implementar un CRUD.

Método del modelo: opera sobre la tabla mediante condiciones.
await Producto.update(
    { precio: 5000 },
    { where: { id: 3 } }
);


Método de instancia: opera sobre un registro previamente obtenido.
const producto = await Producto.findByPk(3);

if (producto) {
    await producto.update({
        precio: 5000
    });
}


Lo mismo ocurre con destroy():
await producto.destroy();


Modelo	Instancia
Producto.update()	producto.update()
Producto.destroy()	producto.destroy()
Puede afectar varios registros	Afecta un registro
Utiliza condiciones where	Ya conoce el registro
Devuelve información sobre registros afectados	update() devuelve la instancia actualizada
Para actualizar o eliminar un recurso individual en una API, resulta conveniente buscar primero el registro y comprobar si existe.
6. Controladores
Un controlador es una función que se ejecuta cuando llega una solicitud HTTP. Generalmente recibe dos objetos:
async function controlador(req, res) {
    // Procesar solicitud
    // Consultar base de datos
    // Enviar respuesta
}


El objeto req
Contiene información de la solicitud.
Propiedad	Obtiene	Ejemplo
req.params	Parámetros de ruta	/productos/3
req.query	Parámetros de consulta	/productos?stock=10
req.body	Cuerpo de la solicitud	JSON de un producto
req.headers	Cabeceras HTTP	Authorization
req.method	Método HTTP	GET, POST, etc.
El objeto res
Permite responder al cliente.
res.status(200).json({ data: producto });


Método	Finalidad
res.status()	Establecer código HTTP.
res.json()	Enviar datos JSON.
res.send()	Enviar contenido.
res.end()	Finalizar sin contenido.
7. Implementación de los cinco controladores
Todos los siguientes controladores pertenecen al archivo controladores/productos.js.

Primero importamos el modelo:
import Producto from "../modelos/Producto.js";


7.1. GET — Obtener todos los productos
export async function obtenerProductos(req, res) {
    const productos = await Producto.findAll();

    return res.status(200).json({
        data: productos
    });
}


No necesitamos recibir parámetros para obtener todos los registros.
7.2. GET — Obtener un producto por ID
export async function obtenerProducto(req, res) {
    const id = req.params.id;

    const producto = await Producto.findByPk(id);

    if (!producto) {
        return res.status(404).json({
            error: "Producto no encontrado"
        });
    }

    return res.status(200).json({
        data: producto
    });
}


El if evita devolver una respuesta exitosa cuando el recurso no existe.
7.3. POST — Crear un producto
export async function crearProducto(req, res) {
    const { nombre, precio, stock } = req.body;

    if (!nombre || !Number.isInteger(precio) || precio < 0) {
        return res.status(422).json({
            error: "Datos inválidos"
        });
    }

    const producto = await Producto.create({
        nombre,
        precio,
        stock
    });

    return res.status(201).json({
        data: producto
    });
}


La desestructuración permite extraer atributos de un objeto:
const { nombre, precio } = req.body;


Equivale a:
const nombre = req.body.nombre;
const precio = req.body.precio;


Es recomendable seleccionar explícitamente los atributos permitidos en lugar de entregar todo req.body al modelo.
7.4. PATCH — Actualizar un producto
export async function actualizarProducto(req, res) {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto) {
        return res.status(404).json({
            error: "Producto no encontrado"
        });
    }

    const { nombre, precio, stock } = req.body;

    await producto.update({
        nombre,
        precio,
        stock
    });

    return res.status(200).json({
        data: producto
    });
}


El modelo aplica sus validaciones durante la actualización.

Diferencia entre PUT y PATCH:
- PUT: reemplazo completo de la representación del recurso.
- PATCH: modificación parcial de sus atributos.
Este ejemplo está pensado para una actualización parcial.
7.5. DELETE — Eliminar un producto
export async function eliminarProducto(req, res) {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto) {
        return res.status(404).json({
            error: "Producto no encontrado"
        });
    }

    await producto.destroy();

    return res.status(204).end();
}


El código 204 indica que la operación fue exitosa y que la respuesta no contiene cuerpo.
8. Rutas y Express Router
Un router determina qué controlador debe ejecutarse según el método HTTP y la dirección solicitada.

Archivo: rutas/productos.js
import { Router } from "express";

import {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../controladores/productos.js";

const router = Router();

router.get("/", obtenerProductos);
router.get("/:id", obtenerProducto);
router.post("/", crearProducto);
router.patch("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

export default router;


La sintaxis general es:
router.metodo("ruta", controlador);


No debes escribir controlador(), porque eso ejecutaría la función inmediatamente, en lugar de entregársela a Express para que la ejecute al recibir una solicitud.
9. Configuración de app.js
import express from "express";
import rutasProductos from "./rutas/productos.js";

const app = express();

app.use(express.json());

app.use("/api/productos", rutasProductos);

export default app;


express.json() permite interpretar cuerpos JSON y acceder a ellos mediante req.body.

app.use() monta el router bajo un prefijo.|


