
let numero = parseInt(prompt("Ingresa un número:"));


document.write("Tabla de multiplicar del ", numero, ": ");
for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    document.write(numero, " x ", (i), " =", resultado, ", " );
}
