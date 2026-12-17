import Usuario from "./usuario.js";
import Juego from "./juego.js";
import Movimiento from "./movimiento.js";
import Favorito from "./favorito.js";

Usuario.hasMany(Movimiento, {
    foreignKey: "usuarioId",
    as: "movimientos"
});

Movimiento.belongsTo(Usuario, {
    foreignKey: "usuarioId",
    as: "usuario"
});

Juego.hasMany(Movimiento, {
    foreignKey: "juegoId",
    as: "movimientos"
});

Movimiento.belongsTo(Juego, {
    foreignKey: "juegoId",
    as: "juego"
});

Usuario.hasMany(Favorito, {
    foreignKey: "usuarioId",
    as: "favoritos"
});

Favorito.belongsTo(Usuario, {
    foreignKey: "usuarioId",
    as: "usuario"
});

Juego.hasMany(Favorito, {
    foreignKey: "juegoId",
    as: "favoritos"
});

Favorito.belongsTo(Juego, {
    foreignKey: "juegoId",
    as: "juego"
});

Usuario.belongsToMany(Juego, {
    through: Favorito,
    foreignKey: "usuarioId",
    otherKey: "juegoId",
    as: "juegosFavoritos"
});

Juego.belongsToMany(Usuario, {
    through: Favorito,
    foreignKey: "juegoId",
    otherKey: "usuarioId",
    as: "usuariosFavoritos"
});

export {
    Usuario,
    Juego,
    Movimiento,
    Favorito
};