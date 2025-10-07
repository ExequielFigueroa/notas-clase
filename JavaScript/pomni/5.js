function validarNumero() {
    let numero;

    do {
        numero = prompt("Ingresa un número entero entre 1 y 100:");

        numero = parseInt(numero);

        if (isNaN(numero)) {
            console.log("¡Error! Debes ingresar un número.");
        } else if (!Number.isInteger(numero)) {
            console.log("¡Error! Debes ingresar un número entero.");
        } else if (numero < 1 || numero > 100) {
            console.log("¡Error! El número debe estar entre 1 y 100.");
        }
    } while (isNaN(numero) || !Number.isInteger(numero) || numero < 1 || numero > 100);

    console.log("Número válido: " (numero));
}

validarNumero();