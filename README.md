# Patitas Motor — v1.0

## Descripción

Patitas Motor es un proyecto educativo desarrollado en JavaScript con Node.js que simula un sistema de gestión veterinaria mediante estructuras de datos.

Permite administrar historiales clínicos, gestionar turnos con prioridad de urgencias, corregir registros y consultar un catálogo jerárquico de servicios.

Los datos se almacenan en memoria durante la ejecución, sin utilizar una base de datos.

## Funcionalidades

- Registro y consulta de historiales clínicos por mascota.
- Cálculo de costos y consulta de vacunaciones.
- Gestión de turnos generales y urgencias.
- Simulación de atención y cálculo de tiempos de espera.
- Corrección de registros mediante deshacer y rehacer.
- Visualización del catálogo de servicios.
- Búsqueda de servicios y sus rutas.
- Cálculo de paquetes con un descuento del 10 %.
- Filtrado de servicios por rango de precios.
- Operaciones recursivas sobre listas enlazadas.
- Validación de estructuras mediante pruebas automatizadas.

## Estructuras de datos utilizadas

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| Nodo | Enlace secuencial | Almacenar datos y conectar elementos. |
| Lista enlazada | Secuencial | Administrar los historiales clínicos. |
| Cola | FIFO | Gestionar turnos generales y urgencias. |
| Pila | LIFO | Administrar las acciones de deshacer y rehacer. |
| Map | Clave-valor | Asociar cada mascota con su historial. |
| Arreglo | Secuencial | Almacenar turnos, servicios y resultados. |
| Árbol | Jerárquico | Organizar las categorías y servicios del catálogo. |
| Pila de llamadas | LIFO | Ejecutar operaciones recursivas. |

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── dominio/
│   │   ├── catalogo.js
│   │   ├── Editor.js
│   │   ├── Recepcion.js
│   │   └── RegistroClinico.js
│   ├── estructuras/
│   │   ├── Cola.js
│   │   ├── ListaEnlazada.js
│   │   ├── Nodo.js
│   │   └── Pila.js
│   ├── reporte.js
│   └── simulacion.js
├── prueba/
├── pruebas/
│   └── todo.js
├── demo.js
├── bitacora.md
└── README.md
```

## Tecnologías

- JavaScript.
- Node.js.
- Git y GitHub.

## Requisitos

- Tener Node.js instalado.
- No se requieren dependencias externas.

## Cómo ejecutar la demostración

Desde la raíz del proyecto, ejecutar:

```bash
node demo.js
```

La demostración contiene cinco secciones:

1. Catálogo de servicios con su jerarquía.
2. Simulación de la mañana con prioridad de urgencias.
3. Corrección de registros con deshacer y rehacer.
4. Historiales clínicos finales.
5. Búsqueda de un servicio, su ruta y precio de paquete.

## Cómo ejecutar las pruebas

```bash
node pruebas/todo.js
```

Las pruebas verifican casos normales y casos borde de las
estructuras implementadas.

- OK: la operación funciona correctamente.
- FALLA: el resultado no coincide con lo esperado.

## Política de atención

- Las urgencias tienen prioridad sobre los turnos generales.
- Cada cola respeta el orden de llegada.
- Las consultas tienen una duración de 20 minutos.
- Una consulta iniciada no se interrumpe.
- Las atenciones se registran al finalizar la consulta.
- Una nueva acción invalida las acciones pendientes de rehacer.
- Si la sala está vacía, el sistema muestra un mensaje sin fallar.

## Limitaciones

- Los datos se pierden al finalizar la ejecución.
- Las consultas tienen una duración fija.
- Las funciones recursivas pueden provocar un desbordamiento
  de la pila de llamadas con estructuras demasiado grandes.
- La búsqueda de vacunaciones y servicios devuelve la
  primera coincidencia.

## Versiones

| Versión | Descripción |
|---|---|
| v0.1 | Nodos, listas enlazadas e historiales clínicos. |
| v0.2 | Colas, pilas, recepción, simulación y editor. |
| v1.0 | Catálogo recursivo, reorganización, demostración y pruebas finales. |

## Complejidad algorítmica

| Estructura | Operación | Tiempo | Espacio auxiliar |
|---|---|---|---|
| Nodo | Crear | O(1) | O(1) |
| Lista enlazada | Agregar al inicio o final | O(1) | O(1) |
| Lista enlazada | Consultar tamaño o si está vacía | O(1) | O(1) |
| Lista enlazada | Buscar, insertar por condición y eliminar | O(n) | O(1) |
| Lista enlazada | Recorrer y sumar costos iterativamente | O(n) | O(1) |
| Lista enlazada | Convertir a arreglo | O(n) | O(n) incluyendo resultado |
| Lista enlazada | Contar, sumar y buscar recursivamente | O(n) | O(n) |
| Lista enlazada | Imprimir al revés recursivamente | O(n) | O(n) |
| Cola | Encolar y desencolar | O(1) | O(1) |
| Cola | Consultar frente, tamaño o si está vacía | O(1) | O(1) |
| Pila | Apilar y desapilar | O(1) | O(1) |
| Pila | Consultar tope, tamaño o si está vacía | O(1) | O(1) |
| Map | Insertar y consultar por clave | O(1) promedio habitual | O(1) |
| Map | Recorrer entradas | O(m) | O(1) |
| Arreglo | Acceder por índice | O(1) | O(1) |
| Arreglo | Push | O(1) amortizado | O(1) amortizado |
| Arreglo | Recorrer y reducir | O(n) | O(1) |
| Arreglo | Filtrar | O(n) | O(r) incluyendo resultado |
| Árbol | Contar servicios y calcular profundidad | O(c) | O(h) |
| Árbol | Listar catálogo | O(c + s), sin contar sangría y salida | O(h), sin contar sangría |
| Árbol | Buscar servicio | O(c + s) | O(h) |
| Árbol | Obtener ruta | O(c + s + h²) | O(h) |
| Árbol | Sumar precios y calcular paquete | O(c + s) | O(h) |
| Árbol | Filtrar servicios por rango | O(c + s + rh) | O(h + r) incluyendo resultado |

### Variables de complejidad

- n: cantidad de elementos.
- m: cantidad de entradas del Map.
- c: cantidad de categorías.
- s: cantidad de servicios.
- h: profundidad del catálogo.
- r: cantidad de resultados.

Las complejidades corresponden al peor caso, excepto
cuando se indica promedio o amortización.

### Complejidad de la simulación

- Temporal: O(n + t).
- Espacial: O(n).

Donde n representa la cantidad de turnos y t la cantidad
de minutos simulados.

---

Proyecto educativo — Algoritmia 2, Riwi.