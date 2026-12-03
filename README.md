# Patitas Motor — v0.2

## Descripción

Patitas Motor es un proyecto desarrollado en JavaScript con Node.js que permite administrar los historiales clínicos, los turnos de atención y las acciones de la recepcionista de una clínica veterinaria mediante estructuras de datos enlazadas.

Su objetivo es registrar, consultar, insertar y eliminar atenciones veterinarias, gestionar turnos con prioridad de urgencias y permitir la corrección de registros mediante las operaciones de deshacer y rehacer.

## Funcionalidades

- Registrar atenciones veterinarias.
- Crear historiales independientes por mascota.
- Agregar nodos al inicio y al final.
- Buscar, insertar y eliminar atenciones.
- Consultar la cantidad de atenciones.
- Calcular el costo total por mascota y el costo general.
- Consultar la vacunación registrada.
- Gestionar turnos generales y urgencias.
- Priorizar las atenciones de urgencia.
- Simular una jornada de atención veterinaria.
- Calcular los tiempos y promedios de espera.
- Registrar automáticamente las consultas terminadas.
- Deshacer y rehacer acciones.
- Corregir registros realizados en mascotas equivocadas.
- Validar que existan turnos antes de llamar al siguiente.
- Generar reportes en la terminal.

## Estructuras de datos utilizadas

| Estructura | Principio | Función |
|---|---|---|
| Nodo | Enlace secuencial | Almacena datos y la referencia al siguiente nodo. |
| ListaEnlazada | Secuencial | Administra el historial clínico de cada mascota. |
| Cola | FIFO | Gestiona los turnos generales y de urgencia. |
| Pila | LIFO | Administra las acciones de deshacer y rehacer. |
| Map | Clave-valor | Asocia el nombre de cada mascota con su historial. |
| Arreglo | Secuencial | Almacena los datos iniciales y los resultados de la simulación. |

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── editor.js
|   └──cola.js
├── bitacora.md
└── README.md
```

## Tecnologías

- JavaScript.
- Node.js.
- Git y GitHub.

## Cómo ejecutar el proyecto

Tener Node.js instalado y ejecutar desde la raíz del proyecto:

### Reporte clínico

```bash
node src/reporte.js
```

### Simulación de atención

```bash
node src/simulacion.js
```

La simulación muestra:

- Orden de atención de las mascotas.
- Hora de llegada e inicio de atención.
- Tiempo y promedio de espera.
- Corrección de un registro equivocado.
- Historial clínico actualizado de cada mascota.
- Validación de la sala de espera vacía.

## Cómo ejecutar las pruebas

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/editor.js
```

## Política de atención

- Las urgencias tienen prioridad sobre los turnos generales.
- Cada cola respeta el orden de llegada (FIFO).
- Cada consulta tiene una duración de 20 minutos.
- Una consulta iniciada no se interrumpe.
- Las atenciones se registran al finalizar la consulta.
- Una acción nueva elimina las acciones pendientes de rehacer.
- Si no existen turnos pendientes, se muestra un mensaje sin interrumpir el programa.

## Complejidad algorítmica

| Estructura | Operación | Complejidad temporal |
|---|---|---|
| Lista enlazada | Agregar al inicio y al final | O(1) |
| Lista enlazada | Buscar, insertar por condición y eliminar | O(n) |
| Lista enlazada | Recorrer | O(n) |
| Cola | Encolar y desencolar | O(1) |
| Cola | Consultar el frente | O(1) |
| Pila | Apilar y desapilar | O(1) |
| Pila | Consultar el tope | O(1) |
| Map | Insertar y consultar por clave | O(1) promedio habitual |
| Arreglo | Acceder por índice | O(1) |
| Arreglo | Recorrer | O(n) |
| Arreglo | Agregar al final con push | O(1) amortizado |
| Editor | Agregar atención | O(1) promedio habitual |
| Editor | Eliminar, deshacer y rehacer | O(n) en el peor caso |

La simulación tiene una complejidad temporal O(n + t) y una complejidad espacial O(n), donde n representa la cantidad de turnos y t los minutos recorridos durante la jornada.

## Resultados de la simulación

| Indicador | Resultado |
|---|---|
| Mascotas atendidas | 7 |
| Turnos de urgencia | 3 |
| Turnos generales | 4 |
| Promedio esperado de urgencias | 8.33 minutos |
| Promedio esperado de generales | 58.75 minutos |
| Atenciones registradas | 8 |
| Corrección con deshacer | Exitosa |
| Pila de rehacer después de la corrección | Vacía |
| Validación de sala vacía | Exitosa |

Las ocho atenciones registradas incluyen una atención adicional utilizada para probar la corrección de errores mediante el editor.

## Limitaciones actuales

- El método `buscar()` retorna la primera coincidencia. La consulta de vacunación funciona con los datos actuales porque cada mascota tiene como máximo una vacunación registrada.
- Los datos se almacenan en memoria y se pierden al finalizar la ejecución.
- La simulación utiliza consultas con una duración fija de 20 minutos.
- El cálculo de los promedios de espera está pendiente de corrección y validación.

## Versiones

### v0.1

- Implementación de nodos y listas simplemente enlazadas.
- Registro e historiales clínicos.
- Consulta de atenciones y generación de reportes.

### v0.2

- Implementación de colas y pilas enlazadas.
- Gestión de turnos con prioridad de urgencias.
- Simulación de una jornada de atención.
- Editor con deshacer y rehacer.
- Integración de las estructuras de datos del motor.
- Validación de seguridad y corrección de registros.

---

Proyecto educativo — Algoritmia 2, Riwi.