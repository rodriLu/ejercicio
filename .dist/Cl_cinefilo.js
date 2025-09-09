export default class Cl_cinefilo {
    _nombre = "";
    _cantAdulto = 0;
    _cantNiño = 0;
    _tipoPelicula = 0;
    constructor(n, cA, cN, tP) {
        this.nombre = n;
        this.cantAdulto = cA;
        this.cantNiño = cN;
        this.tipoPelicula = tP;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }

    set cantAdulto(cA) {
        this._cantAdulto = cA;
    }

    get cantAdulto () {
        return this._cantAdulto;
    }

    set cantNiño(cN){
        this._cantNiño = cN;
    }

    get cantNiño() {
        return this._cantNiño;
    }
    set tipoPelicula(tP) {
        this._tipoPelicula = tP;
    }
    get tipoPelicula() {
        return this._tipoPelicula;
    }

     montoAdulto(){
       return this._cantAdulto * 2;
    }

    montoNiño(){
       return this._cantNiño * 1;
    }

    totalPagar(){
        return this.montoAdulto() + this.montoNiño();
    }

    totalEntradas(){
        return this._cantAdulto + this._cantNiño;
    }


    salaDePelicula() {
        if(this._tipoPelicula == 1)
            return "Dracula";
        else if (this._tipoPelicula == 2)
            return "Thor";
        else if (this._tipoPelicula == 3)
            return "Aladino";
    }
}