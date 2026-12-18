import { Router } from "express";

// [IA E3] Inicio
import { registrar, login, yo } from "../controladores/auth.js";
// [IA E3] final

import { autenticar } from "../middlewares/autenticar.js";


const router = Router();

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
// POST /api/auth/registro (el prefijo /api/auth se pone en app.js)
router.post("/registro", registrar);
// [IA E3] fin


router.post("/login", login);

router.get("/yo", autenticar, yo);




export default router;