- **Fecha:** 2026-18-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** 

## Objetivo

Al probar el endpoint de entrar a un juego relacionado a movimientos, salio un error, lo cual es necesario arreglar

## Conversación (texto completo, sin editar)

### Prompt 1
Estoy desarrollando un endpoint, al usarlo con un peticiones.http donde pruebo los endpoint, este arrojo el siguiente error:}
### ERROR
HTTP/1.1 404 Not Found
X-Powered-By: Express
Access-Control-Allow-Origin: http://localhost:5173
Vary: Origin
Content-Security-Policy: default-src 'none'
X-Content-Type-Options: nosniff
Content-Type: text/html; charset=utf-8
Content-Length: 160
Date: Sat, 19 Dec 2026 01:23:46 GMT
Connection: close

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Error</title>
</head>
<body>
<pre>Cannot POST /api/juegos/1/entrada</pre>
</body>
</html>

### Respuesta 1
El mensaje clave del error es:
Cannot POST /api/juegos/1/entrada


Esto significa que Express recibió la solicitud HTTP, pero no encontró una ruta registrada que coincida con el método POST y la URL indicada.
1. Posibles causas
Causa	Qué revisar
Ruta no registrada	Falta router.post().
Método incorrecto	Utilizaste router.get() o router.put().
Router incorrecto	Registraste la ruta en movimientos.js en lugar de juegos.js.
URL incorrecta	La ruta definida no coincide con la solicitud.
Router no montado	Falta app.use() en app.js.
Servidor desactualizado	No se guardaron los cambios.
2. Cómo debería funcionar
peticiones.httpPOST /api/juegos/1/entrada

app.jsapp.use("/api/juegos", rutasJuegos)

rutas/juegos.jsrouter.post("/:id/entrada", entrarAJuego)

controladores/movimientos.jsentrarAJuego(req, res)

Sequelize / SQLite


El problema probablemente se encuentra antes de llegar al controlador.

# Pompt 2
Enséñame de manera compactaa implementar rutas anidadas, enseñame de consultas de relaciones de muchos a muchos, el uso de "comandos" como model o as, acceso a esos resultados, y que pasa si se usan recursos que no existen y relaciones que estan vacias.
# Respuesta 2
Mini clase — Rutas anidadas y relaciones N:M
Trabajaremos con Express y Sequelize, utilizando como ejemplo estudiantes que pueden inscribirse en múltiples cursos.
1. Rutas anidadas
Una ruta anidada permite acceder a un recurso que está relacionado con otro recurso.
Ruta	Propósito
GET /api/estudiantes	Obtener todos los estudiantes.
GET /api/estudiantes/2	Obtener el estudiante 2.
GET /api/estudiantes/2/cursos	Obtener los cursos del estudiante 2.
Para implementarla en Express:

app.js
app.use("/api/estudiantes", rutasEstudiantes);


rutas/estudiantes.js
router.get("/:id/cursos", obtenerCursosEstudiante);


controladores/estudiantes.js
export async function obtenerCursosEstudiante(req, res) {
    const id = req.params.id;

    // Consultar los cursos relacionados
}


No existe un método especial para crear rutas anidadas. Simplemente construimos una URL que representa la relación entre recursos.
2. Relaciones muchos a muchos (N:M)
Una relación muchos a muchos requiere una tabla intermediaria.

En Sequelize definimos esta relación mediante belongsToMany():
Estudiante.belongsToMany(Curso, {
    through: Inscripcion,
    foreignKey: "estudianteId",
    otherKey: "cursoId",
    as: "cursos"
});

Curso.belongsToMany(Estudiante, {
    through: Inscripcion,
    foreignKey: "cursoId",
    otherKey: "estudianteId",
    as: "estudiantes"
});


Propiedad	Función
through	Indica el modelo intermediario.
foreignKey	Clave foránea del modelo de origen.
otherKey	Clave foránea del modelo de destino.
as	Alias o nombre de la asociación.
3. Consultar relaciones mediante include
Normalmente, si ejecutamos:
const estudiante = await Estudiante.findByPk(1);


Solamente obtenemos los atributos del estudiante.

Para obtener también sus cursos utilizamos include:
const estudiante = await Estudiante.findByPk(1, {
    include: [{
        model: Curso,
        as: "cursos"
    }]
});


Esto se conoce como Eager Loading: cargar los registros relacionados como parte de la consulta.
Opciones de consulta
Aunque informalmente podemos llamarlos comandos, técnicamente son propiedades de configuración.
Propiedad	Función
include	Incorpora modelos relacionados.
model	Especifica el modelo que queremos incorporar.
as	Identifica la asociación mediante su alias.
attributes	Selecciona los atributos que queremos obtener.
through	Configura los datos de la tabla intermediaria.
where	Establece condiciones de filtrado.
required	Determina si debe existir una relación para devolver el registro principal.
Importante: as debe coincidir exactamente con el alias definido en la asociación.
4. Uso de attributes y through
Consideremos la siguiente consulta:
const estudiante = await Estudiante.findByPk(1, {
    attributes: ["id", "nombre"],
    include: [{
        model: Curso,
        as: "cursos",
        attributes: ["nombre"],
        through: {
            attributes: []
        }
    }]
});


Estamos seleccionando el ID y nombre del estudiante, únicamente el nombre de sus cursos y excluyendo los atributos de la tabla intermediaria.

5. Acceder a los resultados
Supongamos que obtenemos:
{
    "id": 1,
    "nombre": "Pedro",
    "cursos": [
        {
            "id": 3,
            "nombre": "Matemáticas"
        },
        {
            "id": 5,
            "nombre": "Programación"
        }
    ]
}


Podemos acceder a sus atributos como cualquier objeto de JavaScript.
Expresión	Resultado
estudiante.id	1
estudiante.nombre	"""Pedro"""
estudiante.cursos	Arreglo de cursos
estudiante.cursos[0]	Primer curso
estudiante.cursos[0].nombre	"""Matemáticas"""
estudiante.cursos.length	2
También podemos recorrer los resultados:
estudiante.cursos.forEach(curso => {
    console.log(curso.nombre);
});


O transformar el arreglo:
const nombres = estudiante.cursos.map(
    curso => curso.nombre
);


Resultado:
["Matemáticas", "Programación"]


El nombre de la propiedad estudiante.cursos proviene del alias as: "cursos".
6. Recursos inexistentes y relaciones vacías
Es fundamental distinguir estas dos situaciones.
Caso 1: estudiante existente con cursos
{
    "id": 1,
    "cursos": [{"id": 3}]
}


HTTP 200 — Consulta exitosa


Caso 2: estudiante existente sin cursos
{
    "id": 2,
    "cursos": []
}


HTTP 200 — Consulta exitosa
El estudiante existe, pero no tiene registros relacionados.

Caso 3: estudiante inexistente
null


HTTP 404 — Recurso no encontrado
findByPk() no encontró el registro principal.


Nunca debemos acceder a estudiante.cursos sin comprobar primero que el estudiante exista, porque intentar acceder a una propiedad de null provocaría un error.
if (!estudiante) {
    return res.status(404).json({
        error: "Estudiante no encontrado"
    });
}


7. required y su relación con SQL
Esta propiedad permite controlar si queremos obtener registros principales que no tengan relaciones.
include: [{
    model: Curso,
    as: "cursos",
    required: false
}]


Configuración	Equivalencia SQL	Comportamiento
required: false	LEFT OUTER JOIN	Incluye estudiantes sin cursos.
required: true	INNER JOIN	Solo incluye estudiantes con cursos relacionados.
required: falserequired: true

LEFT OUTER JOINEstudiante	Cursos
Pedro	Matemáticas, Programación
Ana	[] (vacío)
Luis	Física
Estudiantes obtenidos: 3
Por defecto, include utiliza required: false, aunque incorporar un where dentro del include cambia normalmente ese comportamiento a required: true.

Cuidado: si utilizas findByPk() con required: true, un estudiante existente sin cursos podría producir null. Por eso, para nuestra ruta anidada conviene utilizar required: false.
8. Implementación completa de una ruta anidada
Uniendo todo lo aprendido:
export async function obtenerCursosEstudiante(req, res) {

    const id = req.params.id;

    const estudiante = await Estudiante.findByPk(id, {
        attributes: ["id"],
        include: [{
            model: Curso,
            as: "cursos",
            through: {
                attributes: []
            },
            required: false
        }]
    });

    if (!estudiante) {
        return res.status(404).json({
            error: "Estudiante no encontrado"
        });
    }

    return res.status(200).json({
        data: estudiante.cursos
    });
}


Registramos el controlador:
router.get("/:id/cursos", obtenerCursosEstudiante);


Y realizamos la solicitud:
GET http://localhost:3000/api/estudiantes/1/cursos


Este ejemplo se concentra en las consultas relacionadas; todavía no incorpora validación del identificador ni autenticación.
9. Ejercicio para practicar
Tienes tres modelos:
Modelo	Atributos
Autor	id, nombre, nacionalidad
Libro	id, titulo, precio
AutorLibro	id, autorId, libroId
Implementa la ruta:
GET /api/autores/:id/libros


La consulta debe devolver exclusivamente los títulos y precios de los libros del autor, excluir los atributos de la tabla intermediaria, responder 404 si el autor no existe y 200 con un arreglo vacío si no tiene libros.
10. Resumen para memorizar
Si necesitas...	Utiliza...
Definir una relación N:M	belongsToMany()
Consultar registros relacionados	include
Especificar el modelo relacionado	model
Identificar la asociación	as
Seleccionar columnas	attributes
Configurar la tabla intermediaria	through
Ocultar atributos intermedios	through: { attributes: [] }
Incluir recursos sin relaciones	required: false
Exigir que exista una relación	required: true
Acceder a los registros relacionados	objeto.alias
Manejar un recurso inexistente	404
Manejar una colección vacía	200 con []

# Prompt 3
Enséñame de manera compacta como realizar consultas y operaciones sobre registros relacionados a otros, enseñame la seleccion sobe atributos, la agrupacion segun atributos, ordenamiento, usar map(), consultas con varios fitlros o condiciones, verificacion, etc.

# Respuesta 3
Mini clase — Consultas y operaciones avanzadas en Sequelize
Utilizaremos Node.js, Sequelize 6 y SQLite. El objetivo es aprender a seleccionar, agrupar, ordenar, filtrar, verificar y modificar registros, incluyendo aquellos relacionados con otros modelos.
1. Datos de ejemplo
Utilizaremos tres tablas: Usuario, Producto y Favorito.
Producto
id	nombre	categoria	precio	activo
1	Teclado	Periféricos	15000	true
2	Mouse	Periféricos	8000	true
3	Monitor	Pantallas	90000	true
4	Televisor	Pantallas	150000	false
5	Notebook	Computadores	450000	true
Usuario
id	nombre
1	Pedro
2	Ana
Favorito
id	usuarioId	productoId
1	1	2
2	1	3
3	2	2
2. Selección de atributos — attributes
Permite especificar qué columnas queremos obtener de una tabla.
const productos = await Producto.findAll({
    attributes: ["nombre", "precio"]
});


Equivalente en SQL:
SELECT nombre, precio FROM productos;


También podemos excluir atributos:
const productos = await Producto.findAll({
    attributes: {
        exclude: ["activo", "categoria"]
    }
});


Esto es especialmente útil cuando queremos evitar devolver información sensible, como contraseñas.
3. Agrupación de registros — group
Permite agrupar registros que comparten el mismo valor en uno o varios atributos.
const categorias = await Producto.findAll({
    attributes: ["categoria"],
    group: ["categoria"]
});


Equivalente en SQL:
SELECT categoria
FROM productos
GROUP BY categoria;


Antes de agrupar
Periféricos

Periféricos

Pantallas

Pantallas

Computadores


Después de agrupar
Periféricos
2 registros agrupados
Pantallas
2 registros agrupados
Computadores
1 registros agrupados



Agrupación con funciones de agregación
También podemos contar cuántos productos existen por categoría.
import { fn, col } from "sequelize";

const categorias = await Producto.findAll({
    attributes: [
        "categoria",
        [fn("COUNT", col("id")), "cantidad"]
    ],
    group: ["categoria"]
});


Elemento	Función
fn()	Ejecuta una función SQL.
col()	Hace referencia a una columna.
"""cantidad"""	Alias del atributo calculado.
group	Determina cómo agrupar los registros.
Resultado:
[
    {"categoria": "Computadores", "cantidad": 1},
    {"categoria": "Pantallas", "cantidad": 2},
    {"categoria": "Periféricos", "cantidad": 2}
]


Puedes utilizar otras funciones como SUM, AVG, MAX y MIN.
4. Ordenamiento — order
Permite ordenar los resultados según uno o varios atributos.
const productos = await Producto.findAll({
    order: [["precio", "ASC"]]
});


- ASC: ascendente, de menor a mayor.
- DESC: descendente, de mayor a menor.
También podemos establecer múltiples criterios:
order: [
    ["categoria", "ASC"],
    ["precio", "DESC"]
]


Primero ordena por categoría y, dentro de cada categoría, por precio descendente.
Simulador de ordenamiento
AtributoPrecio
DirecciónASCDESC



Producto.findAll({
    order: [["precio", "ASC"]]
});

Nombre	Categoría	Precio
Mouse	Periféricos	$8.000
Teclado	Periféricos	$15.000
Monitor	Pantallas	$90.000
Televisor	Pantallas	$150.000
Notebook	Computadores	$450.000
5. Transformación de resultados — map()
map() es un método de JavaScript, no de Sequelize. Permite transformar cada elemento de un arreglo y generar uno nuevo.

Sintaxis:
const nuevoArreglo = arreglo.map(elemento => expresion);


Por ejemplo:
const productos = await Producto.findAll();

const nombres = productos.map(p => p.nombre);


Resultado:
["Teclado", "Mouse", "Monitor", "Televisor", "Notebook"]


También podemos transformar objetos completos:
const resultado = productos.map(p => ({
    nombre: p.nombre,
    precioConDescuento: p.precio * 0.9
}));


Diferencia entre map, filter y find
Método	Función	Devuelve
map()	Transforma elementos.	Arreglo
filter()	Selecciona elementos que cumplen una condición.	Arreglo
find()	Busca el primer elemento que cumple una condición.	Elemento o undefined
forEach()	Ejecuta una acción por cada elemento.	undefined
Recuerda que, cuando trabajamos con bases de datos, normalmente es preferible filtrar mediante where antes que traer todos los registros y filtrarlos con JavaScript.
6. Consultas con múltiples condiciones — where
Condición AND
Por defecto, múltiples atributos dentro de where se interpretan como condiciones simultáneas.
const productos = await Producto.findAll({
    where: {
        categoria: "Periféricos",
        activo: true
    }
});


Equivalente en SQL:
SELECT * FROM productos
WHERE categoria = 'Periféricos'
AND activo = true;


Operadores de Sequelize
Para condiciones más complejas importamos Op:
import { Op } from "sequelize";


Operador	Significado	SQL
Op.eq	Igual	=
Op.ne	Distinto	<>
Op.gt	Mayor que	>
Op.gte	Mayor o igual	>=
Op.lt	Menor que	<
Op.lte	Menor o igual	<=
Op.between	Entre dos valores, inclusive	BETWEEN
Op.in	Pertenece a un conjunto	IN
Op.like	Coincidencia de texto	LIKE
Op.and	Conjunción	AND
Op.or	Disyunción	OR
Op.is	Comparación con nulo, entre otros	IS
Ejemplo con rangos:
const productos = await Producto.findAll({
    where: {
        precio: {
            [Op.gte]: 10000,
            [Op.lte]: 100000
        },
        activo: true
    }
});


Ejemplo con OR:
const productos = await Producto.findAll({
    where: {
        [Op.or]: [
            { categoria: "Pantallas" },
            { precio: { [Op.lt]: 10000 } }
        ]
    }
});


Simulador de múltiples condiciones
CategoríaTodasPrecio máximo$100.000

[x] Solamente productos activos
Producto.findAll({
  where: {
    precio: { [Op.lte]: 100000 },
    activo: true
  }
});

Resultados: 3 de 5Teclado

$15.000

Mouse

$8.000

Monitor

$90.000


7. Verificación de registros
Antes de realizar operaciones sobre registros relacionados, debemos comprobar que las entidades correspondientes existan.
Método	Propósito	Si no encuentra resultados
findByPk(id)	Buscar por clave primaria.	null
findOne({ where })	Buscar un registro por condiciones.	null
findAll({ where })	Buscar todos los registros que coincidan.	[]
count({ where })	Contar registros coincidentes.	0
Por ejemplo, comprobar si un producto existe:
const producto = await Producto.findByPk(productoId);

if (!producto) {
    return res.status(404).json({
        error: "Producto no encontrado"
    });
}


Comprobar si una relación ya existe:
const existente = await Favorito.findOne({
    where: {
        usuarioId,
        productoId
    }
});

if (existente) {
    return res.status(409).json({
        error: "El favorito ya existe"
    });
}


El código 409 representa un conflicto con el estado actual del recurso.
8. Consultar registros relacionados
Podemos combinar where, include, attributes y order en una misma consulta.

Suponiendo que Favorito tiene una asociación belongsTo con Producto cuyo alias es producto:
const favoritos = await Favorito.findAll({
    where: {
        usuarioId: 1
    },
    include: [{
        model: Producto,
        as: "producto",
        attributes: ["nombre", "precio"]
    }]
});


Resultado:
[
    {
        "id": 1,
        "usuarioId": 1,
        "productoId": 2,
        "producto": {
            "nombre": "Mouse",
            "precio": 8000
        }
    },
    {
        "id": 2,
        "usuarioId": 1,
        "productoId": 3,
        "producto": {
            "nombre": "Monitor",
            "precio": 90000
        }
    }
]


Para obtener únicamente los nombres de los productos relacionados:
const nombres = favoritos.map(f => f.producto.nombre);


Resultado:
["Mouse", "Monitor"]


9. Crear relaciones y prevenir duplicados
Supongamos que queremos agregar un producto a los favoritos de un usuario.

Una vez realizadas las verificaciones, creamos la relación:
const favorito = await Favorito.create({
    usuarioId,
    productoId
});


Unicidad compuesta
Además de verificar con findOne(), debemos proteger la base de datos contra duplicados.

En la configuración del modelo:
indexes: [
    {
        unique: true,
        fields: ["usuarioId", "productoId"]
    }
]


Esto significa que la combinación de ambos atributos debe ser única.
usuarioId	productoId	¿Permitido?
1	2	Sí
1	3	Sí
2	2	Sí
1	2	No, duplicado
La verificación mediante findOne() permite responder con un mensaje amigable, mientras que la restricción de la base de datos garantiza la unicidad incluso ante solicitudes simultáneas. También debemos manejar el error de unicidad si se produce durante la inserción.
10. Métodos estáticos y métodos de instancia
Los métodos estáticos se ejecutan directamente sobre el modelo, mientras que los métodos de instancia se ejecutan sobre un registro previamente obtenido.

Método de instancia:
const favorito = await Favorito.findByPk(1);

if (favorito) {
    await favorito.destroy();
}


Método estático:
const eliminados = await Favorito.destroy({
    where: {
        usuarioId: 1,
        productoId: 2
    }
});


Operación	Método estático	Método de instancia
Eliminar	Modelo.destroy()	registro.destroy()
Actualizar	Modelo.update()	registro.update()
Consultar	Modelo.findAll()	—
Crear	Modelo.create()	—
El método estático destroy() devuelve la cantidad de registros eliminados.
if (eliminados === 0) {
    return res.status(404).json({
        error: "Favorito no encontrado"
    });
}

return res.status(204).end();


En este caso eliminamos la relación, no el usuario ni el producto.
11. Combinar todos los conocimientos
Obtener las categorías de productos activos, sin repetirlas, ordenadas alfabéticamente y devolver únicamente sus nombres.
const productos = await Producto.findAll({
    attributes: ["categoria"],
    where: {
        activo: true
    },
    group: ["categoria"],
    order: [["categoria", "ASC"]]
});

const categorias = productos.map(p => p.categoria);

return res.status(200).json({
    data: categorias
});


Equivalente en SQL:
SELECT categoria
FROM productos
WHERE activo = true
GROUP BY categoria
ORDER BY categoria ASC;


Este es prácticamente el mismo procedimiento que utilizamos para obtener los tipos de juegos en la tarea 16 de tu proyecto.
12. Ejercicio práctico
Utilizando los modelos del comienzo, implementa las siguientes consultas sin mirar los ejemplos anteriores.
1. Obtener únicamente el nombre y precio de los productos.
2. Obtener las categorías sin duplicados.
3. Contar los productos por categoría.
4. Obtener los productos activos cuyo precio esté entre 10000 y 100000, ordenados de mayor a menor precio.
5. Obtener los productos que pertenezcan a la categoría Pantallas o Periféricos.
6. Obtener los favoritos del usuario 1, incluyendo los nombres de los productos relacionados.
7. Transformar el resultado anterior en un arreglo de nombres.
8. Verificar si el usuario 2 tiene marcado el producto 3 como favorito.
9. Agregar un favorito verificando previamente que el usuario y producto existan y que no esté duplicado.
10. Eliminar el favorito correspondiente al usuario 1 y producto 3 sin consultar previamente el registro.
Resumen para memorizar
Necesidad	Herramienta
Seleccionar columnas	attributes
Agrupar registros	group
Ordenar registros	order
Filtrar registros	where
Condiciones avanzadas	Op
Funciones de agregación	fn, col
Transformar arreglos	map()
Consultar relaciones	include
Verificar existencia por PK	findByPk()
Verificar existencia por condiciones	findOne()
Prevenir duplicados	unique compuesto
Insertar registros	create()
Eliminar por condiciones	destroy({ where })
