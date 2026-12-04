const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const Cola = require("../src/estructuras/Cola.js");
const Pila = require("../src/estructuras/Pila.js");

function verificar(caso, ejecutar) {
    try {
        ejecutar();
        console.log("OK - " + caso);
    } catch (error) {
        console.error("FALLA - " + caso, error.message);
        process.exitCode = 1;
    }
}

verificar("Nodo enlaza dos datos", () => {
    const primero = new Nodo("A");
    const segundo = new Nodo("B");
    primero.siguiente = segundo;

    assert.equal(primero.dato, "A");
    assert.equal(primero.siguiente, segundo);
    assert.equal(primero.siguiente.dato, "B");
});

verificar("Nodo aislado termina en null", () => {
    const nodo = new Nodo();

    assert.equal(nodo.dato, undefined);
    assert.equal(nodo.siguiente, null);
});

verificar("ListaEnlazada conserva el orden de las inserciones", () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal("B");
    lista.agregarAlInicio("A");
    assert.equal(lista.insertarDespuesDe(dato => dato === "B", "C"), true);

    assert.deepEqual(lista.aArreglo(), ["A", "B", "C"]);
    assert.equal(lista.cola.dato, "C");
    assert.equal(lista.obtenerTamanio(), 3);
});

verificar("ListaEnlazada queda vacía al eliminar su único nodo", () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal("A");

    assert.equal(lista.eliminar(dato => dato === "A"), "A");
    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
    assert.equal(lista.obtenerTamanio(), 0);
    assert.equal(lista.eliminar(() => true), null);
});

verificar("Cola atiende en orden de llegada", () => {
    const cola = new Cola();
    cola.encolar("A");
    cola.encolar("B");

    assert.equal(cola.verfrente(), "A");
    assert.equal(cola.tamanio(), 2);
    assert.equal(cola.desencolar(), "A");
    assert.equal(cola.desencolar(), "B");
});

verificar("Cola vacía devuelve null y libera sus extremos", () => {
    const cola = new Cola();
    cola.encolar("A");
    cola.desencolar();

    assert.equal(cola.estaVacia(), true);
    assert.equal(cola.verfrente(), null);
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.frente, null);
    assert.equal(cola.final, null);
    assert.equal(cola.tamanio(), 0);
});

verificar("Pila retira primero el último dato apilado", () => {
    const pila = new Pila();
    pila.apilar("A");
    pila.apilar("B");

    assert.equal(pila.verTope(), "B");
    assert.equal(pila.tamanio(), 2);
    assert.equal(pila.desapilar(), "B");
    assert.equal(pila.desapilar(), "A");
});

verificar("Pila vacía devuelve null", () => {
    const pila = new Pila();
    pila.apilar("A");
    pila.desapilar();

    assert.equal(pila.estaVacia(), true);
    assert.equal(pila.verTope(), null);
    assert.equal(pila.desapilar(), null);
    assert.equal(pila.tamanio(), 0);
});
