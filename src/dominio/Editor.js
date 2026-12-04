const Pila = require("../estructuras/Pila.js");
const RegistroClinico = require("./RegistroClinico.js");

class Editor {
    constructor() {
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion
        });

        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.historiales.get(mascota);

        if (!historial) {
            return null;
        }

        let actual = historial.cabeza;
        let anterior = null;

        while (actual !== null) {

            if (condicion(actual.dato)) {

                const atencion = actual.dato;

                historial.eliminar(dato => dato === atencion);

                this.pilaDeshacer.apilar({
                    tipo: "eliminar",
                    mascota: mascota,
                    atencion: atencion,
                    anterior: anterior
                });

                this.pilaRehacer = new Pila();

                return atencion;
            }

            anterior = actual.dato;
            actual = actual.siguiente;
        }

        return null;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaDeshacer.desapilar();

        const historial = this.registro.historiales.get(
            accion.mascota
        );

        if (accion.tipo === "agregar") {

            historial.eliminar(
                dato => dato === accion.atencion
            );

        } else if (accion.tipo === "eliminar") {

            if (accion.anterior === null) {

                historial.agregarAlInicio(accion.atencion);

            } else {

                historial.insertarDespuesDe(
                    dato => dato === accion.anterior,
                    accion.atencion
                );
            }
        }

        this.pilaRehacer.apilar(accion);

        return true;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }

        const accion = this.pilaRehacer.desapilar();

        const historial = this.registro.historiales.get(
            accion.mascota
        );

        if (accion.tipo === "agregar") {

            historial.agregarAlFinal(accion.atencion);

        } else if (accion.tipo === "eliminar") {

            historial.eliminar(
                dato => dato === accion.atencion
            );
        }

        this.pilaDeshacer.apilar(accion);

        return true;
    }
}

module.exports = Editor;