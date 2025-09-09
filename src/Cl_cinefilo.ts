export default class Cl_cinefilo {
    private _nombre: string = "";
    private _cantAdulto: number = 0;
    private _cantNiño: number = 0;
    private _tipoPelicula: number = 0;

    constructor(n:string, cA:number, cN:number, tP:number) {
        this.nombre = n;
        this.cantAdulto = cA;
        this.cantNiño = cN;
        this.tipoPelicula = tP;
    }

    set nombre (n: string) {
        this._nombre = n;
    }

    get nombre(): string {
        return this._nombre;
    }

    set cantAdulto (cA: number) {
        this._cantAdulto = cA;
    }

    get cantAdulto (): number {
        return this._cantAdulto;
    }

    set cantNiño (cA: number) {
        this._cantNiño = this.cantNiño;
    }

    get cantNiño (): number {
        return this._cantNiño;
    }

    set tipoPelicula(tP: number) {
        this._tipoPelicula = tP;
    }

    get tipoPelicula(): number {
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