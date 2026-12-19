import express from "express";
import cors from "cors";
import rutasJuegos from "./rutas/juegos.js";
import rutasMovimientos from "./rutas/movimientos.js";
import rutasUsuarios from "./rutas/usuarios.js";
import rutasFavoritos from "./rutas/favoritos.js";

const app = express();

app.use(cors({
    origin: process.env.ORIGEN_FRONTEND
}));

app.use(express.json());

app.use("/api/juegos", rutasJuegos);
app.use("/api/movimientos", rutasMovimientos);
app.use("/api/usuarios", rutasUsuarios);
app.use("/api/favoritos", rutasFavoritos);

app.get("/api/salud", (req, res) => {
    res.status(200).json({
        data: {
            mensaje: "El servidor funciona correctamente"
        }
    });
});

export default app;