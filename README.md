# Patitas Motor — v0.1

## Descripción

Patitas Motor es un proyecto desarrollado en JavaScript con Node.js que permite administrar los historiales clínicos de una clínica veterinaria mediante listas simplemente enlazadas.

Su objetivo es registrar, consultar, insertar y eliminar atenciones veterinarias, manteniendo un historial independiente por mascota.

## Funcionalidades

- Registrar atenciones veterinarias.
- Crear historiales independientes por mascota.
- Agregar nodos al inicio y al final.
- Buscar, insertar y eliminar atenciones.
- Consultar la cantidad de atenciones.
- Calcular el costo total por mascota y el costo general.
- Consultar la vacunación registrada.
- Generar reportes en la terminal.

## Estructuras de datos utilizadas

| Estructura | Función |
|---|---|
| Nodo | Almacena los datos de una atención y la referencia al siguiente nodo. |
| ListaEnlazada | Administra el historial clínico de cada mascota. |
| Map | Asocia el nombre de cada mascota con su historial. |
| Arreglo | Permite cargar los datos iniciales y facilita las pruebas. |

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   └── lista.js
├── bitacora.md
└── README.md
```

## Tecnologías

- JavaScript.
- Node.js.
- Git y GitHub.

## Cómo ejecutar el proyecto

Tener Node.js instalado y ejecutar desde la raíz del proyecto:

```bash
node src/reporte.js
```

## Cómo ejecutar las pruebas

```bash
node pruebas/nodos.js
node pruebas/lista.js
```

## Complejidad algorítmica

El proyecto utiliza listas simplemente enlazadas para realizar inserciones al inicio y al final en O(1), mientras que las operaciones de búsqueda, recorrido y eliminación por condición tienen una complejidad temporal O(n) en el peor caso.

## Limitaciones actuales

El método `buscar()` retorna la primera coincidencia. La consulta de vacunación funciona con los datos actuales porque cada mascota tiene como máximo una vacunación registrada.

## Versión

**v0.1:** Primera versión del motor de registro clínico.

Proyecto educativo — Algoritmia 2, Riwi.