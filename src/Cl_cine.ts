import type Cl_cinefilo from "./Cl_cinefilo";
export default class Cl_cine {

    private acVentas: number = 0;
    private acEntradas: number = 0;
    private cntPeli1: number = 0;
    private cntPeli2: number = 0;
    private cntPeli3: number = 0;
    private acMontoPeli1: number = 0;
    private acMontoPeli2: number = 0;
    private acMontoPeli3: number = 0;
    private mayorPlan: string = "";
    private mayorMonto: number = 0;

    constructor() {}

    procesarCinefilo(c: Cl_cinefilo) {

        this.acVentas += c.totalPagar();

        this.acEntradas += c.totalEntradas();

       if (c.tipoPelicula == 1) {
           this.cntPeli1 = this.cntPeli1 + 1;
           
       }
       else if (c.tipoPelicula == 2) {
           this.cntPeli2 = this.cntPeli2 + 1;
           
       }
       else if (c.tipoPelicula == 3) {
           this.cntPeli3 = this.cntPeli3 + 1;
           
       }

       if (c.tipoPelicula == 1) {
           this.acMontoPeli1 += c.totalPagar();
       }
       else if (c.tipoPelicula == 2) {
           this.acMontoPeli2 += c.totalPagar();
       }
       else if (c.tipoPelicula == 3) {
           this.acMontoPeli3 += c.totalPagar(); 
       }


       }  
        
    peliculaFavorito() {
       if (this.cntPeli1 > this.cntPeli2 && this.cntPeli1 > this.cntPeli3) {
           this.mayorPlan = "Dracula";
       }
       else if (this.cntPeli2 > this.cntPeli1 && this.cntPeli2 > this.cntPeli3) {
           this.mayorPlan = "Thor";
       }
       else if (this.cntPeli3 > this.cntPeli1 && this.cntPeli3 > this.cntPeli2) {
           this.mayorPlan = "Aladin";
       }
       else {this.mayorPlan = "todas las peliculas fueron vista por igual" }
       return this.mayorPlan;
    }

     peliculaMasVendida(){

        if (this.acMontoPeli1 > this.acMontoPeli2 && this.acMontoPeli1 > this.acMontoPeli3) {
           this.mayorMonto = this.acMontoPeli1;
       }
       else if (this.acMontoPeli2 > this.acMontoPeli1 && this.acMontoPeli2 > this.acMontoPeli3) {
           this.mayorMonto = this.acMontoPeli2;
       }
       else if (this.acMontoPeli3 > this.acMontoPeli1 && this.acMontoPeli3 > this.acMontoPeli3) {
           this.mayorMonto = this.acMontoPeli3;
       }
       else this.mayorMonto = this.acMontoPeli3;
       return this.mayorMonto;

    }

    cantEntradas(){
        return this.acEntradas;
    }

    montoTotalVendido(){
        return this.acVentas;
    }
   }

