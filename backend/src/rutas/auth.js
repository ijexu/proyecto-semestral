import { Router } from "express";

import { registrar, login } from "../controladores/auth.js";

const router = Router();

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
// POST /api/auth/registro (el prefijo /api/auth se pone en app.js)
router.post("/registro", registrar);
// [IA E3] fin


router.post("/login", login);

export default router;