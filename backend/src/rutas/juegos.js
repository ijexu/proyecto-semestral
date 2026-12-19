import { Router } from "express";

import {
    obtenerJuegos,
    obtenerJuego,
    crearJuego,
    actualizarJuego,
    eliminarJuego,
    obtenerTiposDeJuego
} from "../controladores/juegos.js";

import { entrarAJuego } from "../controladores/movimientos.js";

// [IA E3] inicio · ia/2026-12-19_ashenkn_rutas-admin.md
import { autenticar } from "../middlewares/autenticar.js";
import { autorizarRoles } from "../middlewares/autorizar.js";
// [IA E3] fin

const router = Router();

router.get("/", obtenerJuegos);
router.get("/tipos", obtenerTiposDeJuego);
router.get("/:id", obtenerJuego);


// [IA E3] inicio · ia/2026-12-19_ashenkn_rutas-admin.md
// Crear, editar y eliminar juegos: solo el administrador
router.post("/", autenticar, autorizarRoles("admin"), crearJuego);
router.put("/:id", autenticar, autorizarRoles("admin"), actualizarJuego);
router.delete("/:id", autenticar, autorizarRoles("admin"), eliminarJuego);
// [IA E3] fin

// [IA E3] inicio · ia/2026-12-19_ashenkn_proteger-endpoints.md
// Entrar a un juego es para cualquier usuario con sesión, no solo para el admin
router.post("/:id/entrada", autenticar, entrarAJuego);
// [IA E3] fin

export default router;