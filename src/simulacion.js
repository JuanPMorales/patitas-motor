const Recepcion = require("./dominio/Recepcion.js");
const Editor = require("./dominio/Editor.js");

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

function simularManana() {
    const editor = new Editor();
    const recepcion = new Recepcion();

    const duracionConsulta = 20;

    let tiempoActual = aMinutos("08:00")
    let consultorioLibre = tiempoActual
    let llegadas = 0

    const resultado = []
    let atencionActual = null;

    while(resultado.length < turnos.length || atencionActual !== null){
        while(llegadas < turnos.length && aMinutos(turnos[llegadas].horaLlegada) <= tiempoActual){
            recepcion.registrarLlegada(turnos[llegadas])
            llegadas++
        }

        if (atencionActual !== null && tiempoActual >= consultorioLibre) {
            editor.agregar(atencionActual.mascota, atencionActual);
            atencionActual = null;
        }


        if (tiempoActual >= consultorioLibre && resultado.length < turnos.length){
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


                atencionActual = {
                    mascota: turno.mascota,
                    motivo: turno.motivo,
                    tipo: turno.tipo,
                    inicio: aHoras(tiempoActual),
                    fin: aHoras(tiempoActual + duracionConsulta)
                }
                consultorioLibre = tiempoActual + duracionConsulta
            }
        }
        tiempoActual++
    }

    return { editor, recepcion, resultado };
}

function promedioEspera(resultado, tipo){
    const turnos = resultado.filter(turno => turno.tipo === tipo);

    const total = turnos.reduce(
        (suma, turno) => suma + turno.espera, 0
    );

    return turnos.length > 0 ? total / turnos.length : 0;
}

function mostrarReporte(resultado){
    console.log("Reporte");

    console.table(resultado);
    console.table([
        {
            tipo: "Urgencia",
            promedio: promedioEspera(resultado, "Urgencia").toFixed(2),
            unidad: "minutos"
        },
        {
            tipo: "General",
            promedio: promedioEspera(resultado, "General").toFixed(2),
            unidad: "minutos"
        }
    ]);
}

// Dia 2 - minireto 8
function simulacionError(editor, mostrarRehacer = false){
    console.log("Error");
    const nuevaAtencion = {
        mascota: "Toby",
        motivo: "Control adicional",
        tipo: "General",
        inicio: "10:20",
        fin: "10:40"
    };

    editor.agregar("Luna", nuevaAtencion);
    console.log("Error: atención de Toby registrada en Luna.");

    editor.deshacer();
    console.log("Deshacer: atención equivocada eliminada.");

    if (mostrarRehacer) {
        editor.rehacer();
        console.log("Rehacer: atención equivocada restaurada en Luna.");

        editor.deshacer();
        console.log("Deshacer: atención equivocada eliminada de nuevo.");
    }

    editor.agregar("Toby", nuevaAtencion);
    console.log("Corrección: atención registrada en Toby.");

    console.table([
        {
            mascota: "Toby",
            atenciones: editor.registro.historiales
                .get("Toby").obtenerTamanio()
        },
        {
            mascota: "Luna",
            atenciones: editor.registro.historiales
                .get("Luna").obtenerTamanio()
        }
    ]);

    console.log("Pila rehacer vacía:", editor.pilaRehacer.estaVacia());
}

function mostrarHistoriales(editor) {

    console.log("Historial Clinico");

    editor.registro.historiales.forEach((historial, mascota) => {

        console.log("\nMascota:", mascota);
        console.log("Total de atenciones:", historial.obtenerTamanio());

        console.table(historial.aArreglo());
    });
}

function validarSeguridad(recepcion){
    console.log("Validar seguridad");
    recepcion.llamarSiguiente()
}

if (require.main === module) {
    const { editor, recepcion, resultado } = simularManana();

    simulacionError(editor);
    mostrarReporte(resultado);
    mostrarHistoriales(editor);
    validarSeguridad(recepcion);
}

module.exports = { simularManana, mostrarReporte, simulacionError, mostrarHistoriales };