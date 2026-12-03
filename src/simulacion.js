const Recepcion = require("./Recepcion.js");

const recepcion = new Recepcion();

const turnos = [
    {
        mascota: "Toby",
        horaLlegada: "08:00",
        tipo: "General",
        motivo: "Control de vacunas"
    },
    {
        mascota: "Max",
        horaLlegada: "08:05",
        tipo: "General",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Luna",
        horaLlegada: "08:10",
        tipo: "Urgencia",
        motivo: "Intoxicación"
    },
    {
        mascota: "Simón",
        horaLlegada: "08:20",
        tipo: "General",
        motivo: "Corte de uñas"
    },
    {
        mascota: "Kira",
        horaLlegada: "08:25",
        tipo: "Urgencia",
        motivo: "Herida en pata"
    },
    {
        mascota: "Nala",
        horaLlegada: "08:40",
        tipo: "General",
        motivo: "Desparasitación"
    },
    {
        mascota: "Rocky",
        horaLlegada: "09:00",
        tipo: "Urgencia",
        motivo: "Dificultad para respirar"
    }
];

function aMinutos(hora){
    const partes = hora.split(":")

    const horas = Number(partes[0])
    const minutos =Number(partes[1])

    return horas * 60 + minutos
}

function aHoras(minutos){
    const horas = Math.floor(minutos / 60)
    const resto = minutos % 60
    const partes = [horas, resto]

    return partes.map(parte => String(parte).padStart(2, "0")).join(":")
}

// Reloj simulado 
const duracionConsulta = 20;

let tiempoActual = aMinutos("08:00")
let consultorioLibre = tiempoActual
let llegadas = 0

const resultado = []

while(resultado.length < turnos.length){
    while(llegadas < turnos.length && aMinutos(turnos[llegadas].horaLlegada) <= tiempoActual){
        recepcion.registrarLlegada(turnos[llegadas])
        llegadas++
    } 


    if (tiempoActual >= consultorioLibre){
        const turno = recepcion.llamarSiguiente();

        if (turno != null){
            const espera = tiempoActual - aMinutos(turno.horaLlegada)

            resultado.push({
                mascota: turno.mascota,
                tipo: turno.tipo,
                llegada: turno.horaLlegada,
                atencion: aHoras(tiempoActual),
                espera: espera
            });
            consultorioLibre = tiempoActual + duracionConsulta
        }
    }
    tiempoActual++
}

console.table(resultado);

const urgencias = resultado.filter(turno => turno.tipo === "Urgencia");

const generales = resultado.filter(turno => turno.tipo === "General");

const totalEsperaUrgencias = urgencias.reduce(
    (total, turno) => total + turno.espera, 0
);

const totalEsperaGenerales = generales.reduce(
    (total, turno) => total + turno.espera, 0
);

const promedioUrgencias = urgencias.length > 0
    ? totalEsperaUrgencias / urgencias.length
    : 0;

const promedioGenerales = generales.length > 0
    ? totalEsperaGenerales / generales.length
    : 0;

console.log("Promedio urgencias:", promedioUrgencias.toFixed(2), "minutos");

console.log("Promedio generales:", promedioGenerales.toFixed(2), "minutos");