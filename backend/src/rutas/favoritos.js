import { Router } from "express";

import {
    obtenerFavoritos,
    agregarFavorito,
    quitarFavorito
} from "../controladores/favoritos.js";

const router = Router();

router.get("/", obtenerFavoritos);
router.post("/", agregarFavorito);
router.delete("/:juegoId", quitarFavorito);

export default router;