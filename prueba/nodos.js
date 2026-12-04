const nodo = require('../src/estructuras/Nodo.js')

const lola = [
    { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
    { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
];


const nodo1 = new nodo(lola[0])
const nodo2 = new nodo(lola[1])
const nodo3 = new nodo(lola[2])

nodo1.siguiente = nodo2
nodo2.siguiente = nodo3

// nodo1.siguiente = null

const cabeza = nodo1
let total = 0 
let actual = cabeza

while (actual !== null) {
    console.log(actual.dato)
    actual = actual.siguiente
}

actual = cabeza

while(actual !== null){
    total += actual.dato.costo
    actual = actual.siguiente
}

console.log(`costo total: ${total}`);

