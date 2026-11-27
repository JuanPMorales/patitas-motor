const nodo = require("./nodo.js");

class listaEnlazada {
    constructor(){
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato){
        const nuevo = new nodo(dato);

        if(this.cabeza === null){
            this.cabeza = nuevo;
            this.cola = nuevo;
        }else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++
    }

    agregarAlInicio(dato){
        const nuevo = new nodo(dato);

        if (this.cabeza === null){
            this.cabeza = nuevo;
            this.cola = nuevo;
        }else{
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++
    }
}
module.exports = listaEnlazada;