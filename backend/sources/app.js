import express from "express";

const app = express();

app.use(express.json());

app.get("/api/salud", (req, res) => {
    res.status(200).json({
        data: {
            mensaje: "El servidor funciona de manera correcta"
        }
    });
});

export default app;