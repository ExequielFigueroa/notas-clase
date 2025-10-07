const contraseñaCorrecta = "1234";
let contraseña;

do {
    contraseña = prompt("Ingrese la contraseña:");
} while (contraseña !== contraseñaCorrecta);

console.log("¡Contraseña correcta!");