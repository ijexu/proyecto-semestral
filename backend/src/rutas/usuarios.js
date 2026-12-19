import { Router } from "express";

import {
    obtenerFavoritosUsuario
} from "../controladores/favoritos.js";

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
import { autenticar } from "../middlewares/autenticar.js";
// [IA E3] fin

const router = Router();

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
// Los favoritos de un usuario exigen un token válido
router.use(autenticar);
// [IA E3] fin

router.get("/:id/favoritos", obtenerFavoritosUsuario);

export default router;