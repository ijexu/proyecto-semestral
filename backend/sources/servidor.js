import app from "./app.js";

const PUERTO = 3000;

app.listen(PUERTO, () => {
    console.log('servidor en http://localhost: (PUERTO))');
});