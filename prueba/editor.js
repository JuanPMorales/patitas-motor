const Editor = require("../src/dominio/Editor.js");

const editor = new Editor();

const mascota = "Lola";

function mostrarPila(pila) {
    const datos = [];
    let actual = pila.tope;

    while (actual !== null) {
        datos.push(`${actual.dato.tipo} ${actual.dato.atencion}`);

        actual = actual.siguiente;
    }

    return datos;
}

function mostrarEstado(paso) {
    const historial = editor.registro.historiales.get(mascota);

    console.log("\n" + paso);

    console.log("Historial:", historial.aArreglo());

    console.log("Deshacer:", mostrarPila(editor.pilaDeshacer));

    console.log("Rehacer:", mostrarPila(editor.pilaRehacer));
}

// Paso 1
editor.agregar(mascota, "A");
mostrarEstado("Agregar A");

// Paso 2
editor.agregar(mascota, "B");
mostrarEstado("Agregar B");

// Paso 3
editor.eliminar(mascota, dato => dato === "A");
mostrarEstado("Eliminar A");

// Paso 4
editor.deshacer();
mostrarEstado("Deshacer");

// Paso 5
editor.deshacer();
mostrarEstado("Deshacer");

// Paso 6
editor.rehacer();
mostrarEstado("Rehacer");

// Paso 7
editor.agregar(mascota, "C");
mostrarEstado("Agregar C");

// Paso 8
editor.rehacer();
mostrarEstado("Rehacer");