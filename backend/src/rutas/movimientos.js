import { Router } from "express";

import {
    obtenerMovimientos,
    obtenerMovimiento,
    realizarDeposito,
    realizarRetiro,
    actualizarNota,
    eliminarMovimiento
} from "../controladores/movimientos.js";

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
import { autenticar } from "../middlewares/autenticar.js";
// [IA E3] fin

const router = Router();

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
// Todas las rutas de movimientos exigen un token válido
router.use(autenticar);
// [IA E3] fin


router.get("/", obtenerMovimientos);
router.get("/:id", obtenerMovimiento);
router.post("/deposito", realizarDeposito);
router.post("/retiro", realizarRetiro);
router.put("/:id", actualizarNota);
router.delete("/:id", eliminarMovimiento);

export default router;