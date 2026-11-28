const listaEnlazada = require('../src/ListaEnlazada')

const listaInicio = new listaEnlazada()
const listaFinal = new listaEnlazada()

function verificar(lista, cabeza, cola, tamanio){
    console.log(`Lista: ${lista.aArreglo().join(", ")}`);
    console.log(`Cabeza correcta: ${lista.cabeza.dato === cabeza ? "Si" : "No"} `);
    console.log(`Cola correcta: ${lista.cola.dato === cola ? "Si" : "No"}`);
    console.log(`Tamaño correcto: ${lista.obtenerTamanio() === tamanio ? "Si" : "Incorrecto"}`);
    console.log(`Utimo enlace correcto: ${lista.cola.siguiente === null ? "Si " : "No"}`);
}
console.log("========");
console.log("Agregar al final de una lista vacía");
listaFinal.agregarAlFinal("A")
verificar(listaFinal, "A", "A", 1)

console.log("========");
console.log("Agregar al final de una lista con un nodo");
listaFinal.agregarAlFinal("B")
verificar(listaFinal, "A", "B", 2)

console.log("========");
console.log("Agregar al final de una lista con varios nodos");
listaFinal.agregarAlFinal("C")
verificar(listaFinal, "A", "C", 3)

console.log("========");
console.log("Agregar al inicio de una lista vacía");
listaInicio.agregarAlInicio("A")
verificar(listaInicio, "A", "A", 1)

console.log("========");
console.log("Agregar al inicio de una lista con un nodo");
listaInicio.agregarAlInicio("B")
verificar(listaInicio, "B", "A", 2)

console.log("========");
console.log("Agregar al inicio de una lista con varios nodos");
listaInicio.agregarAlInicio("C")
verificar(listaInicio, "C", "A", 3)

// minireto 3 - dia 1
console.log("======");
const buesqueda = new listaEnlazada();

buesqueda.agregarAlFinal("A");
buesqueda.agregarAlFinal("B");
buesqueda.agregarAlFinal("C");

console.log(buesqueda.aArreglo());
console.log(buesqueda.buscar(dato => dato === "B"));
console.log(buesqueda.buscar(dato => dato === "X"));
