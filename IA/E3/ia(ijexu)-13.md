- **Fecha:** 2026-18-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** 

## Objetivo

Al probar el endpoint de entrar a un juego relacionado a movimientos, salio un error, lo cual es necesario arreglar

## Conversación (texto completo, sin editar)

### Prompt 1
Enséñame de manera comprimida los conocimientos necesarios para implementar filtros de recursos. Incluye el funcionamiento de `where`, los operadores de Sequelize, la combinación de condiciones AND y OR de SQL, etc.

### Respuesta 1

Miniclase — Filtrado de recursos con Sequelize
Objetivo: aprender a construir consultas con condiciones dinámicas utilizando JavaScript, Express, Sequelize y SQLite.

Como ya conoces SQL, utilizaremos equivalencias entre SQL y Sequelize para facilitar el aprendizaje.

1. La propiedad where
La propiedad where permite establecer las condiciones que deben cumplir los registros de una consulta.

SQL:

SELECT *
FROM juegos
WHERE tipo = 'cartas';

Sequelize:

const juegos = await Juego.findAll({
    where: {
        tipo: "cartas"
    }
});

Dentro de where, cada propiedad representa un atributo del modelo y su valor representa la condición.

También puedes declarar las condiciones por separado:

const condiciones = {
    tipo: "cartas"
};

const juegos = await Juego.findAll({
    where: condiciones
});

Si el objeto está vacío, no se aplica ningún filtro.

2. Operadores de Sequelize
Para realizar comparaciones más complejas, debemos importar Op:

import { Op } from "sequelize";

Operador

SQL

Significado

Op.eq

=

Igual

Op.ne

!=

Distinto

Op.gt

>

Mayor

Op.gte

>=

Mayor o igual

Op.lt

<

Menor

Op.lte

<=

Menor o igual

Op.between

BETWEEN

Dentro de un intervalo

Op.in

IN

Pertenece a un conjunto

Op.notIn

NOT IN

No pertenece a un conjunto

Op.like

LIKE

Coincidencia de texto

Op.and

AND

Todas las condiciones

Op.or

OR

Al menos una condición

Op.is

IS

Comprobación, por ejemplo, de NULL

Sintaxis general
where: {
    atributo: {
        [Op.operador]: valor
    }
}

Los corchetes permiten utilizar el valor de Op.operador como clave del objeto. Esto se conoce como propiedad calculada en JavaScript.

Ejemplos
Mayor o igual:

where: {
    monto: {
        [Op.gte]: 500
    }
}

WHERE monto >= 500

Intervalo:

where: {
    monto: {
        [Op.between]: [100, 500]
    }
}

WHERE monto BETWEEN 100 AND 500

Conjunto de valores:

where: {
    tipo: {
        [Op.in]: ["cartas", "dados"]
    }
}

WHERE tipo IN ('cartas', 'dados')

Valores nulos:

where: {
    juegoId: {
        [Op.is]: null
    }
}

WHERE juegoId IS NULL

3. Combinar condiciones AND y OR
Consideremos los siguientes registros ficticios:

ID

Nombre

Tipo

Activo

Apuesta mínima

1

Póker

cartas

true

500

2

Blackjack

cartas

false

200

3

Ruleta

ruleta

true

100

4

Dados

dados

true

50

5

Lucky Seven

tragamonedas

false

300

A. AND implícito
Sequelize utiliza AND automáticamente entre condiciones de diferentes atributos.

where: {
    tipo: "cartas",
    activo: true
}

WHERE tipo = 'cartas'
AND activo = true

Resultado: Póker.

B. AND explícito
También podemos escribirlo utilizando Op.and.

where: {
    [Op.and]: [
        { tipo: "cartas" },
        { activo: true }
    ]
}

El resultado es exactamente el mismo.

C. OR
where: {
    [Op.or]: [
        { tipo: "cartas" },
        { activo: true }
    ]
}

WHERE tipo = 'cartas'
OR activo = true

Resultado: Póker, Blackjack, Ruleta y Dados.

Visualización de AND y OR
AND
OR

La zona verde representa los registros seleccionados.
Póker

Blackjack

Ruleta

Dados

Lucky Seven

1 de 5 registros seleccionados.
D. Combinar AND con OR
where: {
    activo: true,

    [Op.or]: [
        { tipo: "cartas" },
        { tipo: "ruleta" }
    ]
}

WHERE activo = true
AND (tipo = 'cartas' OR tipo = 'ruleta')

Resultado: Póker y Ruleta.

4. Recibir filtros mediante Express
Los filtros se envían normalmente mediante parámetros de consulta (query parameters).

GET /api/juegos?tipo=cartas&activo=true
Express permite acceder a ellos mediante req.query.

const tipo = req.query.tipo;
const activo = req.query.activo;

También podemos utilizar desestructuración:

const { tipo, activo } = req.query;

Importante: los valores individuales normalmente se reciben como cadenas de texto.

Parámetro HTTP

Valor en JavaScript

?tipo=cartas

"cartas"

?activo=true

"true"

?activo=false

"false"

?monto=500

"500"

Parámetro ausente

undefined

5. Validar y convertir los parámetros
Categorías
Para comprobar si un valor pertenece a un conjunto permitido, utilizamos includes().

const tipos = [
    "cartas",
    "ruleta",
    "dados",
    "tragamonedas"
];

tipos.includes("cartas"); // true
tipos.includes("futbol"); // false

Booleanos
const activo = req.query.activo;

if (activo !== "true" && activo !== "false") {
    return res.status(400).json({
        error: "Estado inválido"
    });
}

const estado = activo === "true";

No utilices Boolean("false"), porque devuelve true.

Números
const monto = Number(req.query.monto);

Después de convertir, debemos validar:

Number.isSafeInteger(monto);

Esta función comprueba que sea un número entero representable de manera segura.

También debes comprobar que el texto original no esté vacío y tenga el formato esperado, porque Number("") devuelve 0.

6. Construcción dinámica de filtros
Este es probablemente el concepto más importante para tu proyecto.

Supongamos que tenemos dos parámetros opcionales, tipo y activo, que ya fueron validados y convertidos.

const where = {};

if (tipo !== undefined) {
    where.tipo = tipo;
}

if (activo !== undefined) {
    where.activo = activo;
}

const juegos = await Juego.findAll({
    where
});
### Prompt 2
Enséñame sobre filtros por categorías y valores booleanos, todo lo relacionado y consideres importante.
### Respuesta 2
Miniclase — Filtros por categorías y valores booleanos

Para implementar estos filtros en tu proyecto utilizaremos JavaScript, Express y Sequelize.

1. ¿Qué es un filtro por categoría?
Es una condición que permite seleccionar registros pertenecientes a un conjunto de valores definidos.

Por ejemplo, en tu modelo Juego tienes cuatro categorías:

cartas

ruleta

dados

tragamonedas

Cada juego pertenece a una de estas categorías.

SQL:

SELECT * FROM juegos
WHERE tipo = 'cartas';

Sequelize:

const juegos = await Juego.findAll({
    where: {
        tipo: "cartas"
    }
});

La igualdad es implícita, por lo que no necesitamos utilizar Op.eq.

2. Recibir categorías mediante Express
El cliente puede solicitar una categoría específica mediante una petición HTTP:

GET /api/juegos?tipo=cartas
En Express recibimos el parámetro mediante:

const tipo = req.query.tipo;

En este caso, tipo contiene "cartas".

Sin embargo, el cliente podría enviar cualquier valor, incluso uno que no pertenezca a nuestras categorías.

GET /api/juegos?tipo=futbol
Por eso necesitamos validar los parámetros antes de realizar la consulta.

3. Validar categorías con includes()
El método includes() permite comprobar si un elemento pertenece a un arreglo.

Sintaxis
arreglo.includes(elemento);

Devuelve un booleano: true o false.

const tiposPermitidos = [
    "cartas",
    "ruleta",
    "dados",
    "tragamonedas"
];

tiposPermitidos.includes("cartas"); // true
tiposPermitidos.includes("futbol"); // false
tiposPermitidos.includes("Cartas"); // false

Ten presente que distingue entre mayúsculas y minúsculas.

Aplicarlo a una validación
if (!tiposPermitidos.includes(tipo)) {
    return res.status(400).json({
        error: "Tipo de juego inválido"
    });
}

El operador ! invierte el resultado booleano.

Expresión

Resultado

includes("cartas")

true

!includes("cartas")

false

includes("futbol")

false

!includes("futbol")

true

Por lo tanto, entramos al if cuando la categoría no está permitida.

4. Parámetros opcionales y undefined
No queremos obligar al cliente a seleccionar una categoría.

Ambas peticiones deben ser válidas:

GET /api/juegos
GET /api/juegos?tipo=cartas
Cuando no se proporciona el parámetro, req.query.tipo devuelve undefined.

Por eso debemos modificar nuestra validación:

if (
    tipo !== undefined &&
    !tiposPermitidos.includes(tipo)
) {
    return res.status(400).json({
        error: "Tipo de juego inválido"
    });
}

Esto significa:

Si el parámetro fue proporcionado y no pertenece a las categorías permitidas, devuelve un error.

Simular parámetro recibido
cartas
Valor recibido	"cartas"
tipo !== undefined

true
!tiposPermitidos.includes(tipo)

false
Condición completa	false
Resultado HTTP

200 — Consulta permitida

5. ¿Qué es un filtro booleano?
Un filtro booleano permite seleccionar registros según una condición verdadera o falsa.

En tu modelo Juego, el atributo activo es booleano.

activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
}

Para obtener solamente los juegos activos:

SQL:

SELECT * FROM juegos
WHERE activo = true;

Sequelize:

const juegos = await Juego.findAll({
    where: {
        activo: true
    }
});

Para obtener los inactivos, simplemente utilizamos false.

6. Diferencia entre cadenas y booleanos
Este es uno de los puntos más importantes.

Cuando recibimos:

GET /api/juegos?activo=false
Express entrega una cadena de texto, no un booleano.

const activo = req.query.activo;

console.log(activo);        // false
console.log(typeof activo); // string

Aunque visualmente sean similares, son valores diferentes.

Expresión

Tipo

Valor

true

boolean

Verdadero

false

boolean

Falso

"true"

string

Texto

"false"

string

Texto

Error común: utilizar Boolean()
Podrías pensar que esto soluciona el problema:

const estado = Boolean(req.query.activo);

Pero JavaScript convierte cualquier cadena no vacía en true.

Boolean("true");  // true
Boolean("false"); // true
Boolean("0");     // true
Boolean("hola");  // true
Boolean("");      // false

Conversor interactivo
Cadena recibida
false
Boolean(valor)
true
valor === "true"
false
¿Es un parámetro permitido?
Sí

7. Validar y convertir booleanos correctamente
Primero debemos comprobar que el valor recibido sea válido.

if (
    activo !== undefined &&
    activo !== "true" &&
    activo !== "false"
) {
    return res.status(400).json({
        error: "Estado inválido"
    });
}

Una alternativa equivalente utilizando includes():

if (
    activo !== undefined &&
    !["true", "false"].includes(activo)
) {
    return res.status(400).json({
        error: "Estado inválido"
    });
}

Después de validar, podemos convertirlo mediante una comparación:

const estado = activo === "true";

Valor recibido

Booleano convertido

"true"

true

"false"

false

La comparación por sí sola no valida el parámetro. Por eso debemos validar antes de convertir y comprobar que el parámetro esté presente.

8. Construcción dinámica del objeto where
Ya sabemos recibir, validar y convertir los parámetros. Ahora debemos agregar las condiciones a nuestra consulta.

const where = {};

if (tipo !== undefined) {
    where.tipo = tipo;
}

if (activo !== undefined) {
    where.activo = activo === "true";
}

Este fragmento supone que los parámetros ya fueron validados.

Finalmente:

const juegos = await Juego.findAll({
    where
});

### Prompt 3
Enséñame como implementar filtros numeros. Incluye conversión de cadenas a números, validación de limites, operadores, y construcción dinámica de condiciones
### Respuesta 3
Filtros numéricos con Express y Sequelize
Un filtro numérico permite seleccionar registros según condiciones sobre cantidades, montos, precios o identificadores.

Para implementarlo necesitamos dominar cinco conceptos: recepción de parámetros, conversión, validación, operadores y construcción dinámica de consultas.
1. Recepción de parámetros numéricos
El cliente realiza una solicitud:
GET /api/movimientos?desde=100&hasta=500


Express recibe los parámetros:
const { desde, hasta } = req.query;


Debemos considerar que:
desde; // "100"
hasta; // "500"


Son cadenas de texto, no números.
2. Conversión de cadenas a números
Existen tres funciones principales:
Entrada	Number()	parseInt()	parseFloat()
"""100"""	100	100	100
"""10.5"""	10.5	10	10.5
"""100abc"""	NaN	100	100
"""hola"""	NaN	NaN	NaN
""""""	0	NaN	NaN
Para nuestro proyecto utilizaremos Number(), porque no queremos aceptar parcialmente cadenas inválidas.
const numero = Number("500");


NaN significa Not a Number e indica que no se obtuvo un resultado numérico válido.
3. Validación numérica
Después de convertir una cadena, debemos comprobar que el número cumpla las reglas del sistema.
Función	Propósito
Number.isNaN(n)	Detectar NaN
Number.isFinite(n)	Comprobar que sea finito
Number.isInteger(n)	Comprobar que sea entero
Number.isSafeInteger(n)	Comprobar que sea un entero seguro
Ejemplo:
const numero = Number(valor);

if (!Number.isSafeInteger(numero) || numero < 0) {
    return res.status(400).json({
        error: "Número inválido"
    });
}


Esto rechaza números negativos, decimales, infinitos y NaN.
Validar antes de convertir
Number() tiene algunos comportamientos que debemos considerar:
Number("");      // 0
Number(" ");     // 0
Number("1e3");   // 1000
Number("0xFF");  // 255


Si solamente queremos aceptar cadenas de dígitos, podemos utilizar una expresión regular:
/^[0-9]+$/.test(valor);


Una función reutilizable sería:
function convertirEntero(valor) {

    if (typeof valor !== "string") {
        return null;
    }

    if (!/^[0-9]+$/.test(valor)) {
        return null;
    }

    const numero = Number(valor);

    if (!Number.isSafeInteger(numero)) {
        return null;
    }

    return numero;
}


Esta función acepta enteros no negativos y devuelve null cuando el parámetro es inválido.
4. Operadores numéricos de Sequelize
Importamos los operadores:
import { Op } from "sequelize";


Sequelize	SQL	Significado
Op.eq	=	Igual
Op.ne	!=	Distinto
Op.gt	>	Mayor
Op.gte	>=	Mayor o igual
Op.lt	<	Menor
Op.lte	<=	Menor o igual
Op.between	BETWEEN	Dentro de un intervalo
Op.notBetween	NOT BETWEEN	Fuera de un intervalo
Op.in	IN	Pertenece a un conjunto
Sintaxis general
where: {
    atributo: {
        [Op.operador]: valor
    }
}


Ejemplos
Montos superiores a 500:
where: {
    monto: { [Op.gt]: 500 }
}


Montos inferiores o iguales a 500:
where: {
    monto: { [Op.lte]: 500 }
}


Montos entre 100 y 500:
where: {
    monto: {
        [Op.gte]: 100,
        [Op.lte]: 500
    }
}


También podemos escribir:
where: {
    monto: {
        [Op.between]: [100, 500]
    }
}


5. Validación de límites
Cuando recibimos dos límites, debemos comprobar que el inferior no supere al superior.
if (desde > hasta) {
    return res.status(400).json({
        error: "Intervalo inválido"
    });
}


Pero si los parámetros son opcionales:
if (
    desde !== undefined &&
    hasta !== undefined &&
    desde > hasta
) {
    return res.status(400).json({
        error: "Intervalo inválido"
    });
}


Esto supone que ambos parámetros ya fueron convertidos y validados.
Desde	Hasta	Resultado
100	500	Válido
500	500	Válido
500	100	Inválido
100	Ausente	Solo límite inferior
Ausente	500	Solo límite superior
Ausente	Ausente	Sin filtro
6. Construcción dinámica de condiciones
No sabemos anticipadamente qué filtros proporcionará el cliente. Por eso construimos las condiciones dinámicamente.

Primero creamos dos objetos vacíos:
const where = {};
const rango = {};


Agregamos las condiciones disponibles:
if (desde !== undefined) {
    rango[Op.gte] = desde;
}

if (hasta !== undefined) {
    rango[Op.lte] = hasta;
}


Incorporamos el rango al objeto where:
if (desde !== undefined || hasta !== undefined) {
    where.monto = rango;
}


Finalmente ejecutamos la consulta:
const movimientos = await Movimiento.findAll({
    where
});


Simulación interactiva
[x] Aplicar límite inferior
Desde200

[x] Aplicar límite superior
Hasta700

Objeto Sequelize generadowhere: {
    monto: {
        [Op.gte]: 200,
        [Op.lte]: 700
    }
}

SQL equivalenteSELECT * FROM movimientos
WHERE monto >= 200
AND monto <= 700;


7. Ejemplo completo de implementación
Veamos cómo se combinan todos los conocimientos en un controlador genérico.
export async function obtenerProductos(req, res) {

    const where = {};
    const rango = {};

    const { desde, hasta } = req.query;

    const min = desde === undefined
        ? undefined
        : convertirEntero(desde);

    const max = hasta === undefined
        ? undefined
        : convertirEntero(hasta);

    // Validar números
    if (min === null || max === null) {
        return res.status(400).json({
            error: "Límite numérico inválido"
        });
    }

    // Validar intervalo
    if (
        min !== undefined &&
        max !== undefined &&
        min > max
    ) {
        return res.status(400).json({
            error: "Intervalo inválido"
        });
    }

    // Construir condiciones
    if (min !== undefined) {
        rango[Op.gte] = min;
    }

    if (max !== undefined) {
        rango[Op.lte] = max;
    }

    if (min !== undefined || max !== undefined) {
        where.precio = rango;
    }

    // Ejecutar consulta
    const productos = await Producto.findAll({
        where
    });

    return res.status(200).json({
        data: productos
    });
}


He utilizado un modelo ficticio Producto para que puedas trasladar los conocimientos a tu proyecto por tu cuenta. El ejemplo requiere importar Op, disponer del modelo y definir la función convertirEntero() anterior.
8. Errores que debes evitar
Sobrescribir condiciones:
// Incorrecto
where.monto = { [Op.gte]: 100 };
where.monto = { [Op.lte]: 500 };


La segunda asignación elimina la primera.
// Correcto
where.monto = {};
where.monto[Op.gte] = 100;
where.monto[Op.lte] = 500;


Ignorar el cero:
// Incorrecto si 0 es un límite permitido
if (min) { ... }

// Correcto
if (min !== undefined) { ... }


Comparar cadenas directamente:
"100" > "20"; // false
100 > 20;     // true


Comprobar operadores mediante Object.keys():
const rango = { [Op.gte]: 100 };

Object.keys(rango).length;     // 0
Reflect.ownKeys(rango).length; // 1


Los operadores de Sequelize son símbolos, por lo que Object.keys() no los detecta.
### Prompt 4
Enséñame cómo implementar filtros sobre movimientos o transacciones, enseña filtrado por identificador de usuario, tipo de movimiento, rango de montos y fechas, validación de parámetros HTTP, combinación de filtros con búsquedas y consultas con relacionesl, y todo lo que consideres importante.
### Respuesta 4
Miniclase — Filtrado de movimientos y transacciones
REQUIERE DE CONOCIMIENTO/ESTUDIO — Filtrado combinado, manejo de fechas, relaciones entre modelos y restricciones de acceso.

En esta clase combinaremos los conocimientos anteriores y aprenderemos algunos nuevos para implementar filtros sobre movimientos utilizando Express, Sequelize y SQLite.
1. Comprender el recurso que vamos a filtrar
Recordemos los atributos del modelo Movimiento de tu proyecto.
Atributo	Tipo de dato	Función
id	INTEGER	Identificador del movimiento
usuarioId	INTEGER	Usuario propietario
tipo	ENUM	deposito, retiro o entrada
monto	INTEGER	Cantidad de tokens
juegoId	INTEGER	Juego asociado, si corresponde
nota	STRING	Descripción del movimiento
fecha	DATE	Fecha y hora del movimiento
Cada atributo permite implementar un tipo diferente de filtro.

Utilizaremos estos registros ficticios como ejemplo durante la clase:
ID	Usuario	Tipo	Monto	Fecha
1	1	deposito	5000	2026-12-01
2	1	retiro	500	2026-12-05
3	2	deposito	2000	2026-12-08
4	1	entrada	300	2026-12-10
5	2	retiro	1000	2026-12-15
6	1	deposito	3000	2026-12-18
2. Filtrado por identificador de usuario
Este filtro permite obtener los movimientos asociados a un usuario específico.

SQL:
SELECT *
FROM movimientos
WHERE usuarioId = 1;


Sequelize:
const movimientos = await Movimiento.findAll({
    where: {
        usuarioId: 1
    }
});


Recibir el identificador mediante HTTP
GET /api/movimientos?usuarioId=1


const usuarioId = req.query.usuarioId;


Como los identificadores deben ser enteros positivos, podemos reutilizar la función convertirId() que desarrollamos anteriormente.
if (usuarioId !== undefined) {

    const id = convertirId(usuarioId);

    if (id === null) {
        return res.status(400).json({
            error: "Identificador inválido"
        });
    }

    where.usuarioId = id;
}


Consideración de seguridad
El parámetro usuarioId sirve para filtrar, pero no demuestra que el cliente tenga autorización para acceder a ese usuario.

Más adelante veremos cómo combinar este filtro con el usuario autenticado mediante JWT.
3. Filtrado por tipo de movimiento
En nuestro sistema existen tres tipos permitidos:
const tiposPermitidos = [
    "deposito",
    "retiro",
    "entrada"
];


El cliente puede solicitar:
GET /api/movimientos?tipo=deposito


Recibimos, validamos y agregamos la condición:
const tipo = req.query.tipo;

if (tipo !== undefined) {

    if (!tiposPermitidos.includes(tipo)) {
        return res.status(400).json({
            error: "Tipo de movimiento inválido"
        });
    }

    where.tipo = tipo;
}


También podemos combinarlo con el identificador:
where: {
    usuarioId: 1,
    tipo: "deposito"
}


Equivalente en SQL:
WHERE usuarioId = 1
AND tipo = 'deposito'


Resultado: movimientos 1 y 6 de nuestra tabla de ejemplo.
4. Filtrado por rango de montos
Utilizaremos los operadores que aprendimos en la clase anterior.
import { Op } from "sequelize";


Por ejemplo:
GET /api/movimientos?montoMin=500&montoMax=3000


Una vez recibidos, convertidos y validados los parámetros, podemos construir el filtro:
const rangoMonto = {};

if (montoMin !== undefined) {
    rangoMonto[Op.gte] = montoMin;
}

if (montoMax !== undefined) {
    rangoMonto[Op.lte] = montoMax;
}

if (
    montoMin !== undefined ||
    montoMax !== undefined
) {
    where.monto = rangoMonto;
}


El resultado, si ambos parámetros están presentes, sería:
where: {
    monto: {
        [Op.gte]: 500,
        [Op.lte]: 3000
    }
}


Debemos validar que ambos montos sean enteros no negativos y que el mínimo no supere al máximo.
5. Filtrado por fechas
Este es uno de los conocimientos nuevos más importantes de esta clase.
A. El objeto Date de JavaScript
JavaScript proporciona el objeto Date para representar fechas y horas.
const fecha = new Date("2026-12-10T00:00:00Z");


Podemos acceder a diferentes propiedades mediante métodos:
Método	Función
getFullYear()	Obtener año local
getMonth()	Obtener mes local, desde 0
getDate()	Obtener día del mes local
getTime()	Obtener milisegundos desde el 1 de enero de 1970 UTC
toISOString()	Representar fecha y hora en formato ISO UTC
setDate()	Modificar día del mes local
setUTCDate()	Modificar día del mes en UTC
B. Formato ISO 8601
Un formato estandarizado para representar fechas es:
2026-12-10T14:30:00.000Z


La T separa la fecha de la hora. La Z indica que la hora está expresada en UTC.
Para nuestros parámetros HTTP podemos utilizar un formato más sencillo:
GET /api/movimientos?fechaDesde=2026-12-01&fechaHasta=2026-12-15


C. Validar fechas
Una primera forma de comprobar una fecha es:
const fecha = new Date(valor);

if (Number.isNaN(fecha.getTime())) {
    return res.status(400).json({
        error: "Fecha inválida"
    });
}


Sin embargo, JavaScript puede normalizar algunas fechas inexistentes.

Por ejemplo, el 30 de febrero podría convertirse en una fecha de marzo.

Para evitarlo, podemos construir una función más estricta:
function convertirFecha(valor) {

    if (typeof valor !== "string") {
        return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        return null;
    }

    const fecha = new Date(valor + "T00:00:00Z");

    if (Number.isNaN(fecha.getTime())) {
        return null;
    }

    if (fecha.toISOString().slice(0, 10) !== valor) {
        return null;
    }

    return fecha;
}


Esta función verifica el tipo de dato, el formato, la validez de la fecha y que JavaScript no haya modificado la fecha original.
Entrada	Resultado
"""2026-12-10"""	Válido
"""2026-02-30"""	Inválido
"""2026-13-01"""	Inválido
"""10-12-2026"""	Inválido
"""2028-02-29"""	Válido
"""hola"""	Inválido
D. Comparar fechas
Podemos comparar objetos Date utilizando operadores de comparación.
const desde = new Date("2026-12-01");
const hasta = new Date("2026-12-15");

desde > hasta; // false
desde < hasta; // true


Por lo tanto, podemos validar un intervalo:
if (desde > hasta) {
    return res.status(400).json({
        error: "Intervalo de fechas inválido"
    });
}


E. Utilizar fechas en Sequelize
Los operadores numéricos que aprendimos también funcionan con fechas.
where: {
    fecha: {
        [Op.gte]: new Date("2026-12-01")
    }
}


Equivalente conceptualmente a:
WHERE fecha >= '2026-12-01 00:00:00'


F. El problema del límite superior
Supongamos que queremos obtener todos los movimientos del 1 al 15 de diciembre.

Si escribimos:
where: {
    fecha: {
        [Op.gte]: new Date("2026-12-01"),
        [Op.lte]: new Date("2026-12-15")
    }
}


El límite superior corresponde a las 00:00 del día 15 en UTC. Por lo tanto, excluiríamos los movimientos realizados posteriormente durante ese día.

La solución es utilizar un límite superior exclusivo correspondiente al día siguiente.
const hasta = new Date("2026-12-15");

hasta.setUTCDate(hasta.getUTCDate() + 1);


Ahora podemos escribir:
where: {
    fecha: {
        [Op.gte]: new Date("2026-12-01"),
        [Op.lt]: hasta
    }
}


Intervalo solicitado: 1 al 15 de diciembreIncluido
Excluido


Consideración: estos ejemplos interpretan los días en UTC. Si el sistema necesita filtrar según el día calendario de Chile, debemos calcular los límites correspondientes a la zona horaria America/Santiago.
6. Construcción dinámica de filtros por fechas
Suponiendo que desde y hasta ya fueron convertidos y validados:
const rangoFecha = {};

if (desde !== undefined) {
    rangoFecha[Op.gte] = desde;
}

if (hasta !== undefined) {

    const siguienteDia = new Date(hasta);

    siguienteDia.setUTCDate(
        siguienteDia.getUTCDate() + 1
    );

    rangoFecha[Op.lt] = siguienteDia;
}

if (
    desde !== undefined ||
    hasta !== undefined
) {
    where.fecha = rangoFecha;
}


El procedimiento es prácticamente idéntico al filtrado por montos, pero utilizamos objetos Date y un límite superior exclusivo.
7. Combinar todos los filtros
Podemos almacenar todas las condiciones dentro de un mismo objeto where.
const where = {
    usuarioId: 1,
    tipo: "deposito",

    monto: {
        [Op.gte]: 1000,
        [Op.lte]: 5000
    },

    fecha: {
        [Op.gte]: new Date("2026-12-01"),
        [Op.lt]: new Date("2026-12-16")
    }
};


Equivalente en SQL:
SELECT *
FROM movimientos
WHERE usuarioId = 1
AND tipo = 'deposito'
AND monto >= 1000
AND monto <= 5000
AND fecha >= '2026-12-01'
AND fecha < '2026-12-16';


Simulador de filtros combinados
UsuarioTodos
TipoTodos

Monto mínimo0

Monto máximo5000

Fecha desde01/12/26
Fecha hasta31/12/26

Buscar en notas
Petición HTTP generadaGET /api/movimientos?montoMin=0&montoMax=5000&fechaDesde=2026-12-01&fechaHasta=2026-12-31

ID	Usuario	Tipo	Monto	Fecha
1	1	deposito	5000	2026-12-01
2	1	retiro	500	2026-12-05
3	2	deposito	2000	2026-12-08
4	1	entrada	300	2026-12-10
5	2	retiro	1000	2026-12-15
6	1	deposito	3000	2026-12-18
Movimientos encontrados6

Suma de montos11.800


Restablecer filtros
El simulador utiliza registros ficticios y no consulta tu base de datos. La suma representa el total de los montos seleccionados, no el saldo del usuario.
8. Combinar filtros con búsquedas
Recordemos que en la tarea 19 implementamos búsquedas mediante Op.like.

Podemos combinar esa búsqueda con cualquier filtro:
const where = {
    usuarioId: 1,
    tipo: "entrada",

    monto: {
        [Op.gte]: 100
    },

    nota: {
        [Op.like]: "%ruleta%"
    }
};


Equivalente en SQL:
SELECT *
FROM movimientos
WHERE usuarioId = 1
AND tipo = 'entrada'
AND monto >= 100
AND nota LIKE '%ruleta%';


Si queremos buscar en múltiples atributos, podemos utilizar Op.or, sin perder las demás condiciones.
9. Consultas con relaciones mediante include
Un movimiento no es una entidad aislada. Puede estar relacionado con un usuario y un juego.
Un usuario puede tener muchos movimientos. Un juego puede estar asociado a muchos movimientos, aunque no todos los movimientos tienen juego.
A. Incluir información de otros modelos
const movimientos = await Movimiento.findAll({
    where,

    include: [
        {
            model: Juego,
            as: "juego"
        },
        {
            model: Usuario,
            as: "usuario",
            attributes: ["id", "nombre", "usuario"]
        }
    ]
});


Propiedad	Función
model	Modelo relacionado
as	Alias definido en la asociación
attributes	Atributos que queremos recuperar
where	Condiciones sobre el modelo
required	Determina si la relación debe existir
Utilizamos attributes en Usuario para evitar devolver información privada, especialmente la contraseña almacenada.
B. Filtrar utilizando atributos de una relación
Supongamos que queremos obtener movimientos asociados a juegos de cartas.

El atributo tipo del juego no pertenece a la tabla Movimiento. Por lo tanto, debemos filtrar dentro del include.
const movimientos = await Movimiento.findAll({

    include: [
        {
            model: Juego,
            as: "juego",

            where: {
                tipo: "cartas"
            },

            required: true
        }
    ]
});


Equivalente conceptualmente a:
SELECT *
FROM movimientos AS m
INNER JOIN juegos AS j
    ON m.juegoId = j.id
WHERE j.tipo = 'cartas';


C. Diferencia entre required: true y false
Configuración	JOIN habitual	Comportamiento
required: true	INNER JOIN	Exige una relación coincidente
required: false	LEFT JOIN	Conserva registros sin relación coincidente
Cuando agregamos un where dentro del include, Sequelize utiliza normalmente required: true de manera implícita, salvo que indiquemos lo contrario.
INNER JOIN
Solo movimientos con juego coincidente.

LEFT JOIN
Todos los movimientos, incluso sin juego coincidente.


Esto es especialmente importante porque los depósitos y retiros de tu proyecto no tienen necesariamente un juego asociado.
10. Seguridad y autorización
Este concepto es fundamental cuando trabajamos con transacciones de usuarios.

Imagina que el usuario 1 inicia sesión y solicita:
GET /api/movimientos?usuarioId=2


Aunque el identificador sea válido, no debería poder acceder a los movimientos del usuario 2.

Si el middleware de autenticación proporciona req.usuario, podemos establecer restricciones según el usuario autenticado.
if (req.usuario.rol !== "admin") {
    where.usuarioId = req.usuario.id;
}


De esta manera, los usuarios normales solo pueden consultar sus propios movimientos, mientras que un administrador podría tener acceso más amplio según las reglas de autorización.

Nunca permitas que un filtro recibido mediante req.query sobrescriba una restricción de seguridad.

Por ejemplo:
// Incorrecto
where.usuarioId = req.usuario.id;
where.usuarioId = req.query.usuarioId;


La segunda asignación elimina la restricción anterior.

La implementación definitiva deberá coordinarse con el middleware de autenticación que desarrolla tu compañero. Este fragmento supone que dicho middleware ya verificó el token y estableció req.usuario.
11. Validaciones HTTP necesarias
Parámetro	Validación
usuarioId	Entero positivo
tipo	Categoría permitida
montoMin	Entero no negativo
montoMax	Entero no negativo
fechaDesde	Fecha válida
fechaHasta	Fecha válida
buscar	Cadena de texto
Intervalo de montos	Mínimo ≤ máximo
Intervalo de fechas	Desde ≤ hasta
Parámetros repetidos	Rechazar si se espera un único valor
Códigos HTTP correspondientes
Situación	Código
Consulta válida	200
Consulta válida sin coincidencias	200
Parámetro inválido	400
Token ausente o inválido	401
Acceso no autorizado	403
Error interno inesperado	500
Recuerda que 422 lo hemos utilizado principalmente para errores de validación en los datos enviados en el cuerpo de las solicitudes de creación o actualización.