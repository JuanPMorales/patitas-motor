const {
    catalogo,
    mostrarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo.js");
const {
    simularManana,
    mostrarReporte,
    simulacionError,
    mostrarHistoriales
} = require("./src/simulacion.js");

console.log("1. Catálogo de servicios");
mostrarCatalogo();

console.log("\n2. Simulación de la mañana con urgencias");
const { editor, resultado } = simularManana();
mostrarReporte(resultado);

console.log("\n3. Corrección con deshacer y rehacer");
simulacionError(editor, true);

console.log("\n4. Historiales finales");
mostrarHistoriales(editor);

console.log("\n5. Búsqueda de un servicio y precio de paquete");
const nombre = "Consulta ocular";
const servicio = buscarServicio(catalogo, nombre);
const ruta = rutaDeServicio(catalogo, nombre);
const paquete = catalogo.subcategorias.find(categoria => categoria.nombre === ruta[1]);

console.log("Servicio:", servicio.nombre);
console.log("Precio del servicio: $" + servicio.precio);
console.log("Ruta:", ruta.join(" > "));
console.log("Paquete " + paquete.nombre + ": $" + precioPaquete(paquete));
