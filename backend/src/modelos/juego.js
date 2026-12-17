import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Juego = sequelize.define("Juego", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    tipo: {
        type: DataTypes.ENUM(
            "tragamonedas", "ruleta", "cartas", "dados"
        ),
        allowNull: false,
        validate: {
            isIn: [["tragamonedas", "ruleta", "cartas", "dados"]]
        }
    },

    icono: {
        type: DataTypes.STRING,
        allowNull: false
    },

    descripcion: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    apuestaMinima: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },

    apuestaMaxima: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },

    activo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    tableName: "juegos",
    timestamps: false,
    validate: {
        validarApuestas() {
            if (this.apuestaMaxima < this.apuestaMinima) {
                throw new Error(
                    "La apuesta máxima no puede ser inferior a la mínima"
                );
            }
        }
    }
});

export default Juego;