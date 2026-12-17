import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Usuario = sequelize.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    apellido: {
        type: DataTypes.STRING,
        allowNull: false
    },

    usuario: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    correo: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },

    nacimiento: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    contrasena: {
        type: DataTypes.STRING,
        allowNull: false
    },

    saldo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },

    rol: {
        type: DataTypes.ENUM("usuario", "admin"),
        allowNull: false,
        defaultValue: "usuario",
        validate: {
            isIn: [["usuario", "admin"]]
        }
    }
}, {
    tableName: "usuarios",
    timestamps: false
});

export default Usuario;