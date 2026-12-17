import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Movimiento = sequelize.define("Movimiento", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    tipo: {
        type: DataTypes.ENUM("deposito", "retiro", "entrada"),
        allowNull: false,
        validate: {
            isIn: [["deposito", "retiro", "entrada"]]
        }
    },

    monto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },

    juegoId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },

    nota: {
        type: DataTypes.STRING(60),
        allowNull: true,
        validate: {
            len: [0, 60]
        }
    },

    fecha: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: "movimientos",
    timestamps: false
});

export default Movimiento;