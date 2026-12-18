import express from "express";
import cors from "cors";
// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
import rutasAuth from "./rutas/auth.js";
// [IA E3] fin

const app = express();

app.use(cors({
    origin: process.env.ORIGEN_FRONTEND
}));

app.use(express.json());

app.get("/api/salud", (req, res) => {
    res.status(200).json({
        data: {
            mensaje: "El servidor funciona correctamente"
        }
    });
});

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
app.use("/api/auth", rutasAuth);
// [IA E3] fin

export default app;