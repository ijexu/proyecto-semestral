import app from "./app.js";
import sequelize from "./db.js";

const PUERTO = Number(process.env.PUERTO || 3000);

async function iniciarServidor() {
    try {
        await sequelize.authenticate();

        console.log("Conexión a SQLite exitosa");

        app.listen(PUERTO, () => {
            console.log(`Servidor ejecutándose en http://localhost:${PUERTO}`);
        });

    } catch (error) {
        console.error("Error al iniciar el servidor:", error);
        process.exit(1);
    }
}

iniciarServidor();