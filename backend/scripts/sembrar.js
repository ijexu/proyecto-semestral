// 1. IMPORTACIONES

import { readFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import sequelize from "../src/db.js";

import {
    Usuario,
    Juego,
    Movimiento,
    Favorito
} from "../src/modelos/index.js";


// 2. FUNCIÓN AUXILIAR

async function leerJSON(nombre) {
    const ruta = new URL(
        `../../frontend/mocks/${nombre}.json`,
        import.meta.url
    );

    const contenido = await readFile(ruta, "utf8");

    return JSON.parse(contenido);
}


// 3. FUNCIÓN PRINCIPAL

async function sembrar() {
    try {
        const usuarios = await leerJSON("usuarios");
        const juegos = await leerJSON("juegos");
        const movimientos = await leerJSON("movimientos");
        const favoritos = await leerJSON("favoritos");

        await sequelize.authenticate();

        await sequelize.sync({ force: true });

        const usuariosPreparados = await Promise.all(
            usuarios.map(async (usuario) => ({
                ...usuario,
                contrasena: await bcrypt.hash(
                    usuario.contrasena, 10
                ),
                rol: "usuario"
            }))
        );

        await Usuario.bulkCreate(usuariosPreparados, {
            validate: true
        });

        await Usuario.create({
            nombre: "Administrador",
            apellido: "Casino",
            usuario: "admin",
            correo: "admin@ejemplo.cl",
            nacimiento: "2000-01-01",
            contrasena: await bcrypt.hash("12345678", 10),
            saldo: 0,
            rol: "admin"
        });

        await Juego.bulkCreate(juegos, {
            validate: true
        });

        await Movimiento.bulkCreate(movimientos, {
            validate: true
        });

        await Favorito.bulkCreate(favoritos, {
            validate: true
        });

        console.log("Usuarios:", await Usuario.count());
        console.log("Juegos:", await Juego.count());
        console.log("Movimientos:", await Movimiento.count());
        console.log("Favoritos:", await Favorito.count());

        console.log("Se realizó correctamente");

    } catch (error) {
        console.error("Error:", error);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}


// 4. EJECUCIÓN DE LA FUNCIÓN PRINCIPAL

await sembrar();