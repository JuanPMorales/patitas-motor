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