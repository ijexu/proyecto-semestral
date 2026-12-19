import express from "express";
import cors from "cors";

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
import rutasAuth from "./rutas/auth.js";
// [IA E3] fin

import rutasJuegos from "./rutas/juegos.js";
import rutasMovimientos from "./rutas/movimientos.js";
import rutasUsuarios from "./rutas/usuarios.js";
import rutasFavoritos from "./rutas/favoritos.js";

import {
    manejarErrores,
    rutaNoEncontrada
} from "./middlewares/errores.js";

const app = express();

app.use(cors({
    origin: process.env.ORIGEN_FRONTEND
}));

app.use(express.json());

app.use("/api/juegos", rutasJuegos);
app.use("/api/movimientos", rutasMovimientos);
app.use("/api/usuarios", rutasUsuarios);
app.use("/api/favoritos", rutasFavoritos);

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
app.use("/api/auth", rutasAuth);
// [IA E3] fin

app.get("/api/salud", (req, res) => {
    res.status(200).json({
        data: {
            mensaje: "El servidor funciona correctamente"
        }
    });
});

app.use(rutaNoEncontrada);
app.use(manejarErrores);

export default app;