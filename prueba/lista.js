const listaEnlazada = require('../src/estructuras/ListaEnlazada')

const listaInicio = new listaEnlazada()
const listaFinal = new listaEnlazada()

function verificar(lista, cabeza, cola, tamanio){
    let cabezaActual = null
    let colaActual = null

    if(lista.cabeza !== null){
        cabezaActual = lista.cabeza.dato
    }

    if(lista.cola !== null){
        colaActual = lista.cola.dato   
    }

    console.log(`Lista: ${lista.aArreglo().join(", ")}`);
    console.log(`Cabeza correcta: ${cabezaActual === cabeza ? "Si" : "No"} `);
    console.log(`Cola correcta: ${colaActual === cola ? "Si" : "No"}`);
    console.log(`Tamaño correcto: ${lista.obtenerTamanio() === tamanio ? "Si" : "Incorrecto"}`);
    console.log(`Ultimo enlace correcto: ${lista.cola === null || lista.cola.siguiente === null ? "Si" : "No"}`);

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
const busqueda = new listaEnlazada();

busqueda.agregarAlFinal("A");
busqueda.agregarAlFinal("B");
busqueda.agregarAlFinal("C");

console.log(busqueda.aArreglo());
console.log(busqueda.buscar(dato => dato === "B"));
console.log(busqueda.buscar(dato => dato === "X"));


busqueda.insertarDespuesDe(dato => dato === "B", "D");
console.log(busqueda.aArreglo());
console.log(busqueda.obtenerTamanio());


console.log("========");
console.log("Eliminar en lista vacía");
const lista1 = new listaEnlazada();

console.log(lista1.eliminar(dato => dato === "A"));
verificar(lista1, null, null, 0);

console.log("========");
console.log("Eliminar el único nodo");
const lista2 = new listaEnlazada();

lista2.agregarAlFinal("A")

console.log(`Dato a eliminar: ${lista2.eliminar(dato => dato === "A")}`);
verificar(lista2, null, null, 0);


console.log("========");
console.log("Eliminar la cabeza");
const lista3 = new listaEnlazada();

lista3.agregarAlFinal("A")
lista3.agregarAlFinal("B")
lista3.agregarAlFinal("C")

console.log(`Dato a eliminar: ${lista3.eliminar(dato => dato === "A")}`);
verificar(lista3, "B", "C", 2);


console.log("========");
console.log("Eliminar la cola");
const lista4 = new listaEnlazada();

lista4.agregarAlFinal("A")
lista4.agregarAlFinal("B")
lista4.agregarAlFinal("C")

console.log(`Dato a eliminar: ${lista4.eliminar(dato => dato === "C")}`);
verificar(lista4, "A", "B", 2);

console.log("========");
console.log("Eliminar algo que no existe");
const lista5 = new listaEnlazada();

lista5.agregarAlFinal("A")
lista5.agregarAlFinal("B")
lista5.agregarAlFinal("C")

console.log(`Dato a eliminar: ${lista5.eliminar(dato => dato === "X")}`);
verificar(lista5, "A", "C", 3);


console.log("========");
console.log("Insertar después de la cola");
const lista6 = new listaEnlazada();

lista6.agregarAlFinal("A")
lista6.agregarAlFinal("B")

console.log(`Dato a insertar: ${lista6.insertarDespuesDe(dato => dato === "B", "C")}`);
verificar(lista6, "A", "C", 3);




