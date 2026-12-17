import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Favorito = sequelize.define("Favorito", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    juegoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "favoritos",
    timestamps: false,
    indexes: [
        {
            unique: true,
            fields: ["usuarioId", "juegoId"]
        }
    ]
});

export default Favorito;