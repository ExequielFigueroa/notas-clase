let numeroFinal = Number(prompt("Ingresa un numero"))
let contador = 1;
let resultado = "";
while(contador <= numeroFinal) {

    resultado += contador + " ";
    contador++
}
alert("Contando " + resultado)