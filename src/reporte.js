const RegistroClinico = require('./RegistroClinico')
const registro = new RegistroClinico()

// Historial de lola
registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    animal: "Gata",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    animal: "Gata",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    animal: "Gata",
    costo: 150000
});

// Historial de toby

registro.registrarAtencion("Toby", {
    fecha: "10/01", 
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    animal: "Perro",
    costo: 60000
})
registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    animal: "Perro",
    costo: 120000
})
registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    animal: "Perro",
    costo: 85000
})

// Historial mía
registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    animal: "Gata",
    costo: 280000
});
registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    animal: "Gata",
    costo: 0
});

// Historial de cada mascota
registro.historiales.forEach((historial, mascota) =>{
    console.log("Mascota:", mascota);

    historial.recorrer(atencion => {
        console.log(atencion);
    })
    console.log(`Cantidad de atencion: ${historial.obtenerTamanio()}`);
    

    // Costo total por mascota 
    let costoTotal = 0

    historial.recorrer(atencion => {
        costoTotal += atencion.costo
    })

    console.log(`Costo total de: ${mascota} es de $${costoTotal.toLocaleString("es-CO")}`);


    const vacunacion = historial.buscar(atencion => {
        return atencion.motivo === "Vacunación anual";
    });

    if (vacunacion === null) {
        console.log("Última vacunación: Sin registro");
    } else {
        console.log("Última vacunación:", vacunacion.fecha);
    }
    console.log("==============");
})

