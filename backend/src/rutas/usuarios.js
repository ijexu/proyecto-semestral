import { Router } from "express";

import {
    obtenerFavoritosUsuario
} from "../controladores/favoritos.js";

const router = Router();

router.get("/:id/favoritos", obtenerFavoritosUsuario);

export default router;