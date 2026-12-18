import { Router } from "express";

import { autenticar } from "../middlewares/autenticar.js";




import { registrar, login, yo, logout } from "../controladores/auth.js";


const router = Router();

// [IA E3] inicio · ia/2026-12-17_ashenkn_ruta-registro.md
// POST /api/auth/registro (el prefijo /api/auth se pone en app.js)
router.post("/registro", registrar);
// [IA E3] fin


router.post("/login", login);

router.get("/yo", autenticar, yo);

router.post("/logout", autenticar, logout);



export default router;