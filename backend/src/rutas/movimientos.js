import { Router } from "express";

import {
    obtenerMovimientos,
    obtenerMovimiento,
    realizarDeposito,
    realizarRetiro,
    actualizarNota,
    eliminarMovimiento
} from "../controladores/movimientos.js";

const router = Router();

router.get("/", obtenerMovimientos);
router.get("/:id", obtenerMovimiento);
router.post("/deposito", realizarDeposito);
router.post("/retiro", realizarRetiro);
router.put("/:id", actualizarNota);
router.delete("/:id", eliminarMovimiento);

export default router;