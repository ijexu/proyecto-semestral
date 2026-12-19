// [IA E3] inicio · ia/2026-12-18_ashenkn_middleware-roles.md
// Deja pasar solo a los roles indicados. Va siempre después de autenticar
export function autorizarRoles(...rolesPermitidos) {
    return function (req, res, next) {
        if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({ error: "No tienes permiso para esta acción." });
        }
        next();
    };
}
// [IA E3] fin