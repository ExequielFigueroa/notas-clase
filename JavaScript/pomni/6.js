function mostrarMenu() {
    let opcion;

    do {

        opcion = prompt("Selecciona una opción:\n1 = Ver perfil\n2 = Cambiar contraseña\n3 = Salir");


        if (opcion === "1") {
            console.log("Opción seleccionada: Ver perfil");
        } else if (opcion === "2") {
            console.log("Opción seleccionada: Cambiar contraseña");
        } else if (opcion === "3") {
            console.log("Opción seleccionada: Salir");
            break;
        } else {
            console.log("¡Error! Debes seleccionar una opción válida (1, 2 o 3).");
        }
    } while (opcion !== "1" && opcion !== "2" && opcion !== "3");
}

mostrarMenu();