- **Fecha:** 2026-12-10
- **Integrante:** Jesús (@ijexu)
- **Herramienta y modelo:** ChatGPT
- **Archivos afectados:** backend

## Objetivo
Se desarrolla servidor.js y al ejecutar node src/servidor.js no aparece el resultado esperado, por lo que se hace uso de IA para ver el error

## Conversación (texto completo, sin editar)

### Prompt 1
Hice este codigo en servidor.js, considera que app.js ya esta desarrollada y funciona correctamente, identifica los errores del codigo y corrige.
import app from "./app.js";

const PUERTO = 3000;

app.listen(PUERTO, () => {
    console.log('servidor en http://localhost: (PUERTO))');
});

### Respuesta 1
Errores identificados:
1. Interpolación incorrecta de la variable PUERTO: estás usando comillas simples ('...') y escribiendo (PUERTO)) como texto literal en vez de usar comillas invertidas (template literals `...`) y ${PUERTO}.

2. Paréntesis extra al final: el mensaje imprime )) al final de la línea por un paréntesis de cierre sobrante.

(Nota: al usar import, recuerda tener "type": "module" en tu package.json o usar la extensión .mjs si aún no lo configuraste).