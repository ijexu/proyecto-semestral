- **Fecha:** 2026-18-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** 

## Objetivo



## Conversación (texto completo, sin editar)

### Prompt 1
Enséñame de manera comprimida como implementar el CRUD de un recurso secundario relacionado con otros modelos, enseñando cosas como las consultas entre modelos, equivalencia, consultas con where, creacion de registros que dependen de modelos, etc.
### Respuesta 1
Aprenderemos a realizar operaciones que involucran varios modelos, sus relaciones y claves foráneas.

Utilizaremos Node.js, Express, Sequelize 6 y SQLite.
1. Modelos relacionados
Supongamos que tenemos dos modelos: Cliente y Pedido.
Un cliente puede tener muchos pedidos. Cada pedido pertenece a un cliente.
Sus asociaciones serían:
Cliente.hasMany(Pedido, {
    foreignKey: "clienteId",
    as: "pedidos"
});

Pedido.belongsTo(Cliente, {
    foreignKey: "clienteId",
    as: "cliente"
});


Estas asociaciones permiten que Sequelize conozca cómo relacionar ambos modelos.
2. Consultas entre modelos: include
include permite consultar información de otros modelos relacionados sin realizar manualmente consultas separadas.
Consulta sin include
const pedidos = await Pedido.findAll();


Resultado:
[
    {
        "id": 1,
        "clienteId": 2,
        "monto": 500
    }
]


Consulta con include
const pedidos = await Pedido.findAll({
    include: [{
        model: Cliente,
        as: "cliente"
    }]
});


Resultado:
[
    {
        "id": 1,
        "clienteId": 2,
        "monto": 500,
        "cliente": {
            "id": 2,
            "nombre": "Pedro",
            "saldo": 1500
        }
    }
]


Propiedad	Función
include	Indica las relaciones que queremos consultar.
model	Especifica el modelo relacionado.
as	Identifica el alias de la asociación.
El alias debe coincidir con el establecido en belongsTo() o hasMany().
Equivalencia con SQL
La consulta anterior equivale aproximadamente a:
SELECT *
FROM pedidos AS p
LEFT JOIN clientes AS c
ON p.clienteId = c.id;


LEFT JOIN e INNER JOIN
Por defecto, include sin filtros utiliza normalmente LEFT OUTER JOIN. Podemos cambiarlo mediante required.
LEFT JOININNER JOIN

include: [{
    model: Cliente,
    as: "cliente",
    required: false
}]

Devuelve todos los pedidos, incluso si no tienen un cliente asociado, cuando el modelo permite esa situación.
3. Seleccionar atributos: attributes
No siempre queremos obtener todos los atributos de un modelo.
const pedidos = await Pedido.findAll({
    include: [{
        model: Cliente,
        as: "cliente",
        attributes: ["id", "nombre"]
    }]
});


Esto devuelve solamente el ID y nombre del cliente relacionado.

También podemos excluir atributos:
attributes: {
    exclude: ["contrasena"]
}


Esto es especialmente importante al consultar modelos de usuarios que contienen información sensible.
4. Consultas con where
where permite establecer condiciones, de manera similar a SQL.
Filtrar por clave foránea
Obtener todos los pedidos del cliente 2:
const pedidos = await Pedido.findAll({
    where: {
        clienteId: 2
    }
});


Equivalencia:
SELECT *
FROM pedidos
WHERE clienteId = 2;


Múltiples condiciones
const pedidos = await Pedido.findAll({
    where: {
        clienteId: 2,
        monto: 500
    }
});


Por defecto, las condiciones se combinan mediante AND.
Operadores de comparación
import { Op } from "sequelize";

const pedidos = await Pedido.findAll({
    where: {
        monto: {
            [Op.gt]: 500
        }
    }
});


| Operador | Equivalencia SQL |
|---|---|
| Op.eq | = |
| Op.ne | != |
| Op.gt | > |
| Op.gte | >= |
| Op.lt | < |
| Op.lte |