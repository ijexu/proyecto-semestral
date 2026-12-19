import { Router } from "express";

import {
    obtenerJuegos,
    obtenerJuego,
    crearJuego,
    actualizarJuego,
    eliminarJuego
} from "../controladores/juegos.js";

import { entrarAJuego } from "../controladores/movimientos.js";

const router = Router();

router.get("/", obtenerJuegos);
router.get("/:id", obtenerJuego);
router.post("/", crearJuego);
router.put("/:id", actualizarJuego);
router.delete("/:id", eliminarJuego);

router.post("/:id/entrada", entrarAJuego);

export default router;