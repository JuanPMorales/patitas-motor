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

## Comparación entre Cola y arreglo

Me di el tiempo para 100.000 turnos y
después retirar los 100.000 turnos con dos implementaciones:

- Una cola enlazada que utiliza encolar() y desencolar().
- Un arreglo que utiliza push() y shift().

Los tiempos se calcularon con Date.now(), restando el momento
de inicio al momento de finalización de cada proceso.

Los objetos se prepararon antes de medir y no se imprimieron
mensajes dentro de los ciclos medidos.

| Implementación | Insertar 100.000 turnos | Retirar 100.000 turnos |
|---|---|---|
| Cola enlazada | 3 ms | 4 ms |
| Arreglo con push y shift | 4 ms | 9369 ms |

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar un turno | `encolar()`: O(1) | `push()`: O(1) amortizado |
| Desencolar un turno | `desencolar()`: O(1) | `shift()`: O(n) en el análisis habitual |
| Consultar el siguiente | `verFrente()`: O(1) | `arreglo[0]`: O(1) |
| Comprobar si está vacía | `estaVacia()`: O(1) | `arreglo.length === 0`: O(1) |
| Consultar cantidad | `tamanio()`: O(1) | `arreglo.length`: O(1) |

| Proceso | Cola enlazada | Arreglo |
|---|---|---|
| Insertar n turnos | O(n) | O(n) amortizado |
| Retirar n turnos | O(n) | O(n²), bajo el modelo habitual de desplazamiento |


## Orden de atención y la hora de inicio de cada mascota
| Orden | Mascota | Tipo | Llegada | Inicio de atención | Fin | Espera |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 min | 
