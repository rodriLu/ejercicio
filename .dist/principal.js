import Cl_cinefilo from "./Cl_cinefilo.js";
import Cl_cine from "./Cl_cine.js";

let cinefilo1 = new Cl_cinefilo ("Felix", 3, 1, 3);
let cinefilo2 = new Cl_cinefilo ("Jose", 2, 0, 2);
let cinefilo3 = new Cl_cinefilo ("Carmen", 1, 3, 3);
let cinefilo4 = new Cl_cinefilo ("Rafael", 4, 0, 1);
let cine = new Cl_cine;

cine.procesarCinefilo(cinefilo1);
cine.procesarCinefilo(cinefilo2);
cine.procesarCinefilo(cinefilo3);
cine.procesarCinefilo(cinefilo4);

alert("Nombre del cinefilo: " + cinefilo1.nombre + " debe pagar " + cinefilo1.totalPagar() + "$" + 
    "\nNombre del cinefilo: " + cinefilo2.nombre + " debe pagar " + cinefilo2.totalPagar() + "$" +
    "\nNombre del cinefilo: " + cinefilo3.nombre + " debe pagar " + cinefilo3.totalPagar() + "$" +
    "\nNombre del cinefilo: " + cinefilo4.nombre + " debe pagar " + cinefilo4.totalPagar() + "$" +
    "\nLa pelicula que vendio mas $ fue: " +  cine.peliculaFavorito() + " con " +cine.peliculaMasVendida() + "$" +
    "\nSe vendieron " + cine.cantEntradas() + " entradas" +
    "\nSe cobro un total de: " + cine.montoTotalVendido() + "$" );

let salida = document.getElementById("salida");
if(salida != null) {
    salida.innerHTML += "Nombre del cinefilo: " + cinefilo1.nombre + " debe pagar " + cinefilo1.totalPagar() + "$" + 
    "<br>Nombre del cinefilo: " + cinefilo2.nombre + " debe pagar " + cinefilo2.totalPagar() + "$" +
    "<br>Nombre del cinefilo: " + cinefilo3.nombre + " debe pagar " + cinefilo3.totalPagar() + "$" + 
    "<br>Nombre del cinefilo: " + cinefilo4.nombre + " debe pagar" + cinefilo4.totalPagar() + "$" +
    "<br>La pelicula que vendio mas $ fue: " + cine.peliculaFavorito() + " con " + cine.peliculaMasVendida() + "$" + 
    "<br>Se vendieron " + cine.cantEntradas() + " entradas" +
    "<br>Se cobro un total de: " + cine.montoTotalVendido() + "$";
}

else {
    console.log ("no se puedo encontrar el elemento con el id 'salida'.");
}
//# sourceMappingURL=principal.js.map