import express from "express";
import cors from "cors";
import rutasJuegos from "./rutas/juegos.js";
import rutasMovimientos from "./rutas/movimientos.js";

const app = express();

app.use(cors({
    origin: process.env.ORIGEN_FRONTEND
}));

app.use(express.json());

app.use("/api/juegos", rutasJuegos);
app.use("/api/movimientos", rutasMovimientos);

app.get("/api/salud", (req, res) => {
    res.status(200).json({
        data: {
            mensaje: "El servidor funciona correctamente"
        }
    });
});

export default app;