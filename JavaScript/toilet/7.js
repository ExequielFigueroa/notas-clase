let cont = 0;
let num = parseInt(prompt("Ingrese un número:"));

while (num >= 0) {
    cont++;
    num = parseInt(prompt("Ingrese otro número:"));
}

console.log("Cantidad de números ingresados:", cont);