import { Sequelize } from "sequelize"; //ERROR DE SINTAXIS CORREGIDO POR IA (IA/E3/ia(ijexu)-6, PROMPT 4) 

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "./data/app.sqlite",
    logging: false
});

export default sequelize;