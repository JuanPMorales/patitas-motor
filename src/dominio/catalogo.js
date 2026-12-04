const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Oftalmología",
                    servicios: [
                        { nombre: "Consulta ocular", precio: 120000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};


function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = "    ".repeat(nivel);

    console.log(sangria + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(
            sangria + "    " + servicio.nombre + " - $" + servicio.precio
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let maximo = 0;

    for (const subcategoria of categoria.subcategorias) {
        maximo = Math.max(maximo, profundidad(subcategoria));
    }

    return maximo + 1;
}

function mostrarCatalogo() {
    console.log("Total de servicios:", contarServicios(catalogo));
    console.log("Profundidad:", profundidad(catalogo));
    listarCatalogo(catalogo);
}


function buscarServicio(categoria, nombre) {

    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {

    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

function sumarPrecios(categoria) {

    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}


function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.90;
}

function serviciosEnRango(categoria, min, max) {

    const resultado = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultado.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        resultado.push(
            ...serviciosEnRango(subcategoria, min, max)
        );
    }

    return resultado;
}

if (require.main === module) {
    mostrarCatalogo();

    const nombres = [
        "Consulta general",
        "Consulta ocular",
        "Peluquería"
    ];

    console.log("\n--- BÚSQUEDA DE SERVICIOS ---");

    for (const nombre of nombres) {
        console.log(nombre, buscarServicio(catalogo, nombre));
    }

    console.log("\n--- RUTAS DE SERVICIOS ---");

    for (const nombre of nombres) {
        console.log(nombre, rutaDeServicio(catalogo, nombre));
    }

    console.log("\n--- PRECIO DE PAQUETES ---");

    const consultas = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Consultas"
    );

    const cirugias = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Cirugías"
    );

    console.log("Paquete Consultas:", precioPaquete(consultas));
    console.log("Paquete Cirugías:", precioPaquete(cirugias));
    console.log("Paquete completo:", precioPaquete(catalogo));

    console.log("\n--- SERVICIOS EN RANGO ---");

    console.table(serviciosEnRango(catalogo, 60000, 60000));
    console.table(serviciosEnRango(catalogo, 120000, 120000));
    console.table(serviciosEnRango(catalogo, 500000, 600000));
}

module.exports = {
    catalogo,
    mostrarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
};
