const Recepcion = require("../src/Recepcion.js");

function aMinutos(hora) {
    const partes = hora.split(":");

    return Number(partes[0]) * 60 + Number(partes[1]);
}

function aHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    return (
        String(horas).padStart(2, "0") +
        ":" +
        String(minutosRestantes).padStart(2, "0")
    );
}

const turnos = [
    {
        mascota: "Toby",
        tipo: "General",
        horaLlegada: "08:00",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        tipo: "General",
        horaLlegada: "08:05",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        tipo: "Urgencia",
        horaLlegada: "08:10",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        tipo: "General",
        horaLlegada: "08:20",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        tipo: "Urgencia",
        horaLlegada: "08:25",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        tipo: "General",
        horaLlegada: "08:40",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        tipo: "Urgencia",
        horaLlegada: "09:00",
        motivo: "Dificultad para respirar"
    }
];

const recepcion = new Recepcion();
const resultados = [];

const duracionAtencion = 20;

let tiempoActual = aMinutos("08:00");
let consultorioLibreDesde = tiempoActual;
let siguienteLlegada = 0;

while (resultados.length < turnos.length) {
    while (
        siguienteLlegada < turnos.length &&
        aMinutos(turnos[siguienteLlegada].horaLlegada) <= tiempoActual
    ) {
        recepcion.registrarLlegada(turnos[siguienteLlegada]);
        siguienteLlegada++;
    }

    if (tiempoActual >= consultorioLibreDesde) {
        const turno = recepcion.llamarSiguiente();

        if (turno !== null) {
            const espera =
                tiempoActual - aMinutos(turno.horaLlegada);

            resultados.push({
                mascota: turno.mascota,
                tipo: turno.tipo,
                horaLlegada: turno.horaLlegada,
                horaAtencion: aHora(tiempoActual),
                minutosEspera: espera
            });

            consultorioLibreDesde =
                tiempoActual + duracionAtencion;
        }
    }

    tiempoActual++;
}

console.log("Resultado");
console.table(resultados);

let esperaUrgencias = 0;
let cantidadUrgencias = 0;

let esperaGenerales = 0;
let cantidadGenerales = 0;

for (const resultado of resultados) {
    if (resultado.tipo === "Urgencia") {
        esperaUrgencias += resultado.minutosEspera;
        cantidadUrgencias++;
    } else {
        esperaGenerales += resultado.minutosEspera;
        cantidadGenerales++;
    }
}

const promedioUrgencias =
    cantidadUrgencias === 0
        ? 0
        : esperaUrgencias / cantidadUrgencias;

const promedioGenerales =
    cantidadGenerales === 0
        ? 0
        : esperaGenerales / cantidadGenerales;

console.log(
    "Espera promedio de urgencias:",
    promedioUrgencias.toFixed(2),
    "minutos"
);

console.log(
    "Espera promedio de generales:",
    promedioGenerales.toFixed(2),
    "minutos"
);

console.log(
    "Fin de la última atención:",
    aHora(consultorioLibreDesde)
);

const calculoManual = [
    { mascota: "Toby", horaAtencion: "08:00", minutosEspera: 0 },
    { mascota: "Luna", horaAtencion: "08:20", minutosEspera: 10 },
    { mascota: "Kira", horaAtencion: "08:40", minutosEspera: 15 },
    { mascota: "Rocky", horaAtencion: "09:00", minutosEspera: 0 },
    { mascota: "Max", horaAtencion: "09:20", minutosEspera: 75 },
    { mascota: "Simón", horaAtencion: "09:40", minutosEspera: 80 },
    { mascota: "Nala", horaAtencion: "10:00", minutosEspera: 80 }
];

console.log("Comparacion calculo manual");

for (let i = 0; i < calculoManual.length; i++) {
    const esperado = calculoManual[i];
    const obtenido = resultados[i];

    const coincide =
        obtenido.mascota === esperado.mascota &&
        obtenido.horaAtencion === esperado.horaAtencion &&
        obtenido.minutosEspera === esperado.minutosEspera;

    console.log(
        `Posición ${i + 1} (${esperado.mascota}):`,
        coincide ? "Coincide" : "No coincide"
    );

    if (!coincide) {
        console.log("Esperado:", esperado);
        console.log("Obtenido:", obtenido);
    }
}