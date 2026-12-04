const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const listaEnlazada = require("../src/estructuras/ListaEnlazada.js");

const registro = new RegistroClinico();

const atenciones = [
    { mascota: "Lola", motivo: "Vacunación anual", costo: 85000 },
    { mascota: "Lola", motivo: "Control de peso", costo: 40000 },
    { mascota: "Lola", motivo: "Limpieza dental", costo: 150000 },
    { mascota: "Toby", motivo: "Consulta por cojera", costo: 60000 },
    { mascota: "Toby", motivo: "Radiografía de pata", costo: 120000 },
    { mascota: "Toby", motivo: "Vacunación anual", costo: 85000 },
    { mascota: "Mía", motivo: "Esterilización", costo: 280000 },
    { mascota: "Mía", motivo: "Control posquirúrgico", costo: 0 }
];

for(const atencion of atenciones){
    registro.registrarAtencion(atencion.mascota, atencion);
}

const resultados = [];

registro.historiales.forEach((historial, mascota) => {

    let costoIterativo = 0;

    historial.recorrer(atencion => {
        costoIterativo += atencion.costo;
    });

    const condicion = dato => dato.motivo === "Vacunación anual";

    resultados.push({
        mascota: mascota,
        tamanioIterativo: historial.obtenerTamanio(),
        tamanioRecursivo: historial.tamanioRecursivo(),
        costoIterativo: costoIterativo,
        costoRecursivo: historial.costoTotalRecursivo(),
        busquedaIgual: historial.buscar(condicion) === historial.buscarRecursivo(condicion)
    });

    console.log("\nHistorial al revés:", mascota);

    historial.imprimirAlReves();
});

console.table(resultados);

const listaGrande = new listaEnlazada();

for(let i = 0; i < 100000; i++){
    listaGrande.agregarAlFinal({
        motivo: "Consulta " + (i + 1),
        costo: 60000
    });
}

console.log("\nPrueba con 100.000 atenciones");

console.log("Tamaño normal:", listaGrande.obtenerTamanio());

try{
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
}catch(error){
    console.log(error.name + ": " + error.message);
}