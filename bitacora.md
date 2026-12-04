# Bitácora: recorrido de nodos enlazados

## Dia 1
### Minireto 1 
### Nodos y flechas
Cada nodo contiene un dato y una referencia `siguiente`. Antes de perder el
enlace, la lista queda así:

```
cabeza
  |
  v
[nodo1: Vacunación anual] ---> [nodo2: Control de peso] ---> [nodo3: Limpieza dental] ---> null
```

Para probar qué pasa al perder un enlace, se asigna `null` a
`nodo1.siguiente` después de construir la cadena:

```js
nodo1.siguiente = null
```

La estructura queda así:

```
cabeza
  |
  v
[nodo1: Vacunación anual] ---> null

[nodo2: Control de peso] ---> [nodo3: Limpieza dental] ---> null
```

El recorrido empieza en `cabeza` y avanza mientras `actual !== null`.
Después de mostrar el dato de `nodo1`, `actual` pasa a ser `null`, así que el
bucle termina.

### miniReto 2

## Agregar al final una lista vacia 

ANTES:

```
cabeza → null
cola   → null
tamanio = 0
```
DESPUÉS:
```
 cabeza → [A] → null
          ↑
         cola
  tamanio = 1
```
## Agregar al inicio de una lista vacía

ANTES:
```
cabeza → null
cola   → null
tamanio = 0
```
DESPUÉS:
```
 cabeza → [A] → null
          ↑
         cola
  tamanio = 1
```

## Agregar al final de una lista con un nodo

ANTES:
```
cabeza → [A] → null
          ↑
         cola
```
DESPUÉS:
```
cabeza → [A] → [B] → null
                ↑
               cola

tamanio = 2 
```

## Agregar al inicio de una lista con un nodo

ANTES:
```
cabeza → [A] → null
          ↑
         cola
```
DESPUÉS:
```
cabeza → [B] → [A] → null
                ↑
               cola

tamanio = 2
```
## Agregar al final de una lista con varios nodos

ANTES:
```
cabeza → [A] → [B] → null
                ↑
               cola
```
DESPUÉS:
```
cabeza → [A] → [B] → [C] → null
                      ↑
                     cola

tamanio = 3
```
## Agregar al inicio de una lista con varios nodos
ANTES:
```
cabeza → [B] → [A] → null
                ↑
               cola
```
DESPUÉS:

```
cabeza → [C] → [B] → [A] → null
                      ↑
                     cola

tamanio = 3
```

# Minireto 3 - día 1

## Caso 1: Eliminar la cabeza
ANTES:
```
cabeza → [A] → [B] → [C] → null
                      ↑
                     cola
```
DESPUÉS:
```
cabeza → [B] → [C] → null
                ↑
               cola

tamanio = 2
```

## Caso 2: Eliminar un nodo intermedio

ANTES:
```
cabeza → [A] → [B] → [C] → null
          ↑     ↑     ↑
       anterior actual cola
```
DESPUÉS:
```
cabeza → [A] ──────→ [C] → null
                      ↑
                     cola

tamanio = 2
```

## Caso 3: Eliminar la cola
ANTES:
```
cabeza → [A] → [B] → [C] → null
                ↑     ↑
            anterior actual
                      cola
```
DESPUÉS:
```
cabeza → [A] → [B] → null
                ↑
               cola

tamanio = 2
```


## Complejidad de las operaciones

Sea `n` la cantidad de nodos de la lista. Las complejidades de búsqueda
suponen que evaluar la condición para cada dato toma tiempo constante.

| Operación | Complejidad temporal | Motivo |
|---|---|---|
| Crear una lista (`constructor`) | O(1) | Inicializa cabeza, cola y tamaño. |
| Agregar al inicio (`agregarAlInicio`) | O(1) | Enlaza el nodo nuevo con la cabeza y actualiza la cabeza. |
| Agregar al final (`agregarAlFinal`) | O(1) | La referencia `cola` permite enlazar el nodo sin recorrer la lista. |
| Recorrer (`recorrer`) | O(n) | Visita cada nodo una vez. |
| Convertir a arreglo (`aArreglo`) | O(n) tiempo, O(n) espacio | Visita los nodos y guarda sus datos en un arreglo nuevo. |
| Comprobar si está vacía (`estaVacia`) | O(1) | Solo comprueba si `cabeza` es `null`. |
| Obtener tamaño (`obtenerTamanio`) | O(1) | Lee el contador `tamanio`. |
| Buscar (`buscar`) | O(n) en el peor caso | Puede revisar todos los nodos si el dato no está o está al final. |
| Insertar después de una condición (`insertarDespuesDe`) | O(n) en el peor caso | Busca el nodo; una vez encontrado, enlazar el nuevo nodo toma O(1). |
| Eliminar por condición (`eliminar`) | O(n) en el peor caso | Recorre la lista hasta encontrar el dato y conserva el nodo anterior para actualizar el enlace. |

### ¿Por qué eliminar la cola requiere recorrer la lista?

Porque una lista simplemente enlazada solo tiene
referencias hacia el siguiente nodo.

Aunque conocemos la cola, no podemos acceder directamente
al nodo anterior. Debemos recorrer la lista desde la
cabeza para encontrarlo y convertirlo en la nueva cola.

Por esta razón, eliminar la cola es O(n) en tiempo
y O(1) en espacio auxiliar.

## Comparación entre ListaEnlazada y Arreglo

Sea `n` la cantidad de elementos de la estructura
y `k` la posición de la atención que queremos consultar.

| Operación | ListaEnlazada | Arreglo | Motivo |
|---|---|---|---|
| Agregar al final | O(1) | O(1) | La lista utiliza la cola y el arreglo utiliza push(). |
| Agregar al inicio | O(1) | O(n) | La lista modifica la cabeza, mientras que el arreglo desplaza los elementos. |
| Acceder a la atención número k | O(n) | O(1) | La lista debe recorrer los nodos, mientras que el arreglo accede directamente por índice. |
| Buscar | O(n) | O(n) | Ambas estructuras pueden necesitar recorrer todos sus elementos. |
| Eliminar la primera atención | O(1) | O(n) | La lista actualiza la cabeza, mientras que el arreglo desplaza los elementos restantes. |

### Conclusión

La lista enlazada es más eficiente para agregar y eliminar
elementos al inicio, ya que solamente modifica referencias.

El arreglo es más eficiente para acceder a una posición
específica, porque permite utilizar índices directamente.

Ambas estructuras tienen una complejidad temporal O(n)
en las búsquedas secuenciales en el peor caso.`

## Estado de una cola con referencias frente y final

Después de encolar a Lola, Toby y Mía: 

```
frente                                  final
  │                                       │
  ▼                                       ▼
[Lola | siguiente] → [Toby | siguiente] → [Mía | null]

Cantidad: 3`
```

Después de desencolar una vez, sale Lola:
```
frente                 final
  │                      │
  ▼                      ▼
[Toby | siguiente] → [Mía | null]

Cantidad: 2
```

## Comparación entre cola enlazada y arreglo

Se midió el tiempo de inserción y eliminación de 100.000
turnos utilizando Date.now(), con los objetos preparados
antes de iniciar la medición.

| Implementación | Insertar | Retirar |
|---|---|---|
| Cola enlazada | 3 ms | 4 ms |
| Arreglo (push y shift) | 4 ms | 9369 ms |

### Complejidad algorítmica

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Insertar | O(1) | O(1) amortizado |
| Retirar | O(1) | O(n) |
| Consultar siguiente | O(1) | O(1) |
| Comprobar si está vacía | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Insertar n turnos | O(n) | O(n) amortizado |
| Retirar n turnos | O(n) | O(n²) |

La cola enlazada es más eficiente al retirar turnos,
porque no necesita desplazar los elementos restantes.

## Orden de atención y comparación con el cálculo manual

| Orden | Mascota | Tipo | Llegada | Inicio manual | Inicio programa | Espera (min) |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 08:00 | 0 |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:20 | 10 |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 08:40 | 15 |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:00 | 0 |
| 5 | Max | General | 08:05 | 09:20 | 09:20 | 75 |
| 6 | Simón | General | 08:20 | 09:40 | 09:40 | 80 |
| 7 | Nala | General | 08:40 | 10:00 | 10:00 | 80 |

### Promedios de espera

| Tipo | Cálculo manual | Programa |
|---|---|---|
| Urgencias | 8.33 min | 8.33 min |
| Generales | 58.75 min | 58.75 min |

## Pila
Utilizare nodos para que todas las operaciones sean O(1).

### Pruebas

Las pilas se representan desde el tope hacia la base.

| Acción | Historial | Deshacer | Rehacer |
|---|---|---|---|
| Agregar A | A | +A | Vacía |
| Agregar B | A, B | +B, +A | Vacía |
| Eliminar A | B | -A, +B, +A | Vacía |
| Deshacer | A, B | +B, +A | -A |
| Deshacer | A | +A | +B, -A |
| Rehacer | A, B | +B, +A | -A |
| Agregar C | A, B, C | +C, +B, +A | Vacía |
| Rehacer | A, B, C | +C, +B, +A | Vacía |

### Complejidad

| Método de Pila | Temporal | Espacial auxiliar |
|---|---|---|
| apilar() | O(1) | O(1) |
| desapilar() | O(1) | O(1) |
| verTope() | O(1) | O(1) |
| estaVacia() | O(1) | O(1) |
| tamanio() | O(1) | O(1) |

El historial final debe contener A, B y C.

## Día 2 - Mini reto 8

### Estructuras de datos

| Estructura | Principio | Uso en Patitas | Complejidad temporal |
|---|---|---|---|
| Nodo | Enlace secuencial | Conectar elementos | Crear O(1) |
| Lista enlazada | Secuencial | Historial clínico | Agregar al inicio y final O(1), buscar, eliminar y recorrer O(n) |
| Cola enlazada | FIFO | Gestionar turnos generales y urgencias | Encolar, desencolar y verFrente O(1) |
| Pila enlazada | LIFO | Deshacer y rehacer acciones | Apilar, desapilar y verTope O(1) |
| Map | Clave-valor | Asociar mascotas con sus historiales | Insertar y consultar O(1) promedio habitual |
| Arreglo | Secuencial | Almacenar turnos y resultados | Acceder O(1), push O(1) amortizado, recorrer O(n) |

### Resultados de la simulación

| Orden | Mascota | Tipo | Llegada | Inicio | Fin | Espera (min) |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 |

### Promedios de espera

| Tipo | Espera total | Turnos | Promedio esperado |
|---|---|---|---|
| Urgencia | 25 min | 3 | 8.33 min |
| General | 235 min | 4 | 58.75 min |

### Corrección de errores

Se registró una atención adicional de Toby en el historial
de Luna. Mediante deshacer se eliminó el registro equivocado
y luego se registró en la mascota correcta.

| Mascota | Atenciones iniciales | Registro equivocado | Deshacer | Corrección |
|---|---|---|---|---|
| Toby | 1 | 1 | 1 | 2 |
| Luna | 1 | 2 | 1 | 1 |

La pila de rehacer quedó vacía después de realizar
la nueva acción.

### Validación de seguridad

Se intentó llamar al siguiente turno con ambas colas
vacías. El programa mostró el mensaje:

"No hay mascotas en la sala de espera."

El programa no presentó errores.

### Complejidad de la simulación

- Temporal: O(n + t).
- Espacial: O(n).

Donde n es la cantidad de turnos y t la cantidad de
minutos recorridos.

## Día 3 - Recursividad y catálogo de servicios

### Planificación de funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | La categoría no tiene subcategorías. | Contar los servicios de cada subcategoría. | Sumar los servicios propios y los de sus subcategorías. |
| listarCatalogo | La categoría no tiene subcategorías. | Listar cada subcategoría aumentando el nivel en 1. | Mostrar la categoría, sus servicios y sus subcategorías con sangría. |
| profundidad | La categoría no tiene subcategorías y retorna 1. | Calcular la profundidad de cada subcategoría. | Sumar 1 a la mayor profundidad encontrada. |

### Traza de la pila de llamadas: Cirugías

| Paso | Acción | Pila (tope primero) | Total activo |
|---|---|---|---|
| 1 | Llamar Cirugías | Cirugías | 0 |
| 2 | Llamar Esterilización | Esterilización, Cirugías | 2 |
| 3 | Esterilización retorna 2 | Cirugías | 2 |
| 4 | Llamar Limpieza dental | Limpieza dental, Cirugías | 1 |
| 5 | Limpieza dental retorna 1 | Cirugías | 3 |
| 6 | Cirugías retorna 3 | Vacía | 3 (resultado final) |

### Resultado de la traza

Cirugías tiene un total de 3 servicios.

La pila de llamadas funciona bajo el principio LIFO,
ya que la última función llamada es la primera en finalizar.

### Funciones implementadas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | Encuentra el servicio o no quedan subcategorías. | Buscar en cada subcategoría. | Retornar la primera coincidencia o null. |
| rutaDeServicio | Encuentra el servicio o no quedan subcategorías. | Buscar la ruta en cada subcategoría. | Agregar el nombre de la categoría actual a la ruta. |
| sumarPrecios | No hay subcategorías. | Sumar los precios de cada subcategoría. | Acumular todos los precios. |
| precioPaquete | No aplica, no es recursiva. | Utilizar sumarPrecios. | Aplicar el 10 % de descuento al total. |
| serviciosEnRango | No hay subcategorías. | Buscar servicios en cada subcategoría. | Unir los servicios que cumplen el rango. |

### Error común: aplicar el descuento en cada llamada recursiva

Ejemplo utilizando la categoría Cirugías:

| Categoría | Precio original |
|---|---:|
| Esterilización | $630.000 |
| Limpieza dental | $150.000 |
| Total | $780.000 |

#### Forma incorrecta

Se aplica el descuento en cada subcategoría:

- Esterilización: $630.000 × 0.90 = $567.000.
- Limpieza dental: $150.000 × 0.90 = $135.000.
- Subtotal: $702.000.
- Cirugías: $702.000 × 0.90 = $631.800.

El resultado es incorrecto porque se aplica el descuento
dos veces, generando un descuento real del 19 %.

#### Forma correcta

- Total: $630.000 + $150.000 = $780.000.
- Descuento: $780.000 × 0.10 = $78.000.
- Precio final: $702.000.

| Método | Precio final | Descuento |
|---|---:|---:|
| Incorrecto | $631.800 | 19 % |
| Correcto | $702.000 | 10 % |

### Funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | null → 0 | Siguiente nodo | Sumar 1 |
| costoTotalRecursivo | null → 0 | Siguiente nodo | Sumar costo |
| buscarRecursivo | null o coincidencia | Siguiente nodo | Retornar resultado |
| imprimirAlReves | null | Siguiente nodo | Imprimir al regresar |

### Resultados esperados

| Mascota | Tamaño iterativo/recursivo | Costo iterativo/recursivo |
|---|---:|---:|
| Lola | 3 / 3 | $275000 |
| Toby | 3 / 3 | $265000 |
| Mía | 2 / 2 | $280000 |

### Impresión al revés

La pila de llamadas funciona bajo el principio LIFO,
permitiendo imprimir los nodos en orden inverso sin
utilizar arreglos ni pilas explícitas.

### Prueba con 100.000 atenciones

Resultado esperado:

- Iterativo: 100000.
- Recursivo: RangeError: Maximum call stack size exceeded.

La recursividad consume memoria O(n) en la pila de
llamadas, provocando un desbordamiento al superar su límite.

### Complejidad algorítmica

| Operación | Tiempo iterativo | Espacio iterativo | Tiempo recursivo | Espacio recursivo |
|---|---|---|---|---|
| Tamaño | O(1) | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) | O(n) | O(n) |

Para imprimir al revés de forma iterativa se considera
una pila o arreglo auxiliar.

### Decisión técnica

| Operación | Versión oficial | Justificación |
|---|---|---|
| Obtener tamaño | Contador | Permite consultar el tamaño en O(1) sin recorrer la lista. |
| Calcular costo total | Iterativa | Utiliza menos memoria, O(1). |
| Buscar | Iterativa | Evita el desbordamiento de la pila de llamadas. |
| Imprimir al revés | Iterativa con pila auxiliar | Permite trabajar con historiales grandes sin superar el límite de recursividad. |

Se conservarán las versiones recursivas con fines educativos,
pero se priorizarán las iterativas por su eficiencia,
menor consumo de memoria y escalabilidad.

## Cierre de bitacora

Durante el proyecto aprendí a implementar y elegir estructuras de datos según las necesidades del problema, analizando su complejidad temporal y espacial.

Comprendí las ventajas de las listas enlazadas, las colas, las pilas y la recursividad, así como sus limitaciones.