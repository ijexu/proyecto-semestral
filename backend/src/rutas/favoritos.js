import { Router } from "express";

import {
    obtenerFavoritos,
    agregarFavorito,
    quitarFavorito
} from "../controladores/favoritos.js";

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
import { autenticar } from "../middlewares/autenticar.js";
// [IA E3] fin


const router = Router();


// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
// Todas las rutas de favoritos exigen un token válido
router.use(autenticar);
// [IA E3] fin

router.get("/", obtenerFavoritos);
router.post("/", agregarFavorito);
router.delete("/:juegoId", quitarFavorito);

export default router;