const Cola = require("../src/estructuras/Cola.js");

const cola = new Cola();

const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:05",
        motivo: "Control de peso"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:10",
        motivo: "Revisión general"
    },
    {
        mascota: "Max",
        tutor: "Pedro",
        horaLlegada: "08:15",
        motivo: "Limpieza dental"
    },
    {
        mascota: "Nala",
        tutor: "Sofía",
        horaLlegada: "08:20",
        motivo: "Control de piel"
    }
];

console.log("Cola Inicial");
console.log("¿Está vacía?", cola.estaVacia());
console.log("Cantidad:", cola.tamanio()); 
console.log("Desencolar estando vacía:", cola.desencolar()); 


console.log("======");
console.log(" Cinco Turnos ");
for (const turno of turnos) {
    cola.encolar(turno);
    console.log("Llegó:", turno.mascota);
}
console.log("¿Está vacía?", cola.estaVacia());
console.log("Cantidad de turnos:", cola.tamanio());


console.log("======");
console.log(" Consultar quien sigue ");
console.log("Siguiente turno:", cola.verfrente());
console.log("Cantidad después de consultar:", cola.tamanio());



console.log("======");
console.log(" Atender el primer turno ");
const primerAtendido = cola.desencolar();
console.log("Turno atendido:", primerAtendido);
console.log("Ahora sigue:", cola.verfrente());
console.log("Turnos pendientes:", cola.tamanio());

console.log("======");
console.log(" Atender los turnos restantes ");
while (!cola.estaVacia()) {
    const atendido = cola.desencolar();

    console.log("Atendiendo a:", atendido.mascota);
    console.log("Turnos pendientes:", cola.tamanio());
}

console.log("======");
console.log(" Estado final ");
console.log("¿Está vacía?", cola.estaVacia() ? "Si" : "No"); 
console.log("Cantidad:", cola.tamanio()); 
console.log("Frente:", cola.frente); 
console.log("Final:", cola.final); 
console.log("Consultar frente vacío:", cola.verfrente());
console.log("Desencolar otra vez:", cola.desencolar());



const cantidadTurnos = 100000;
const turnosMedicion = [];

for (let i = 0; i < cantidadTurnos; i++) {
    turnosMedicion.push({
        mascota: `Mascota ${i + 1}`,
        tutor: `Tutor ${i + 1}`,
        horaLlegada: "08:00",
        motivo: "Consulta general"
    });
}

const colaMedicion = new Cola();
const arregloMedicion = [];
const inicioEncolarCola = Date.now();

for (let i = 0; i < cantidadTurnos; i++) {
    colaMedicion.encolar(turnosMedicion[i]);
}
const tiempoEncolarCola = Date.now() - inicioEncolarCola;

const inicioDesencolarCola = Date.now();

for (let i = 0; i < cantidadTurnos; i++) {
    colaMedicion.desencolar();
}
const tiempoDesencolarCola = Date.now() - inicioDesencolarCola;


const inicioPush = Date.now();
for (let i = 0; i < cantidadTurnos; i++) {
    arregloMedicion.push(turnosMedicion[i]);
}

const tiempoPush = Date.now() - inicioPush;


const inicioShift = Date.now();

for (let i = 0; i < cantidadTurnos; i++) {
    arregloMedicion.shift();
}

const tiempoShift = Date.now() - inicioShift;


console.log("========");
console.log(" Tiempos para 100.000 turnos ");

console.log("Cola - encolar:", tiempoEncolarCola, "ms");
console.log("Cola - desencolar:", tiempoDesencolarCola, "ms");

console.log("Arreglo - push:", tiempoPush, "ms");
console.log("Arreglo - shift:", tiempoShift, "ms");

console.log(" Comprobacion final ");

console.log("Tamaño de la cola:", colaMedicion.tamanio()); 
console.log("Tamaño del arreglo:", arregloMedicion.length); 

