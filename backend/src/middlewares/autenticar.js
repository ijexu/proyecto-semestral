import jwt from "jsonwebtoken";

// Exige un token válido. Deja el usuario del token en req.usuario

export function autenticar(req, res, next) {
    const [tipo, token] = (req.headers.authorization ?? "").split(" ");

    if (tipo !== "Bearer" || !token) {
        return res.status(401).json({ error: "Debes iniciar sesión." });
    }

    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRETO);
        next();
    } catch {
        res.status(401).json({ error: "Tu sesión expiró. Inicia sesión nuevamente." });
    }
}