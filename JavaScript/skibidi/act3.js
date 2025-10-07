secreto = 7

res = parseInt(prompt("Trata de adivinar el numero secreto"))

if (res === secreto){

    alert("Ganaste 0.1 centavos!!")
}
if (res > secreto)
{
    alert("El numero es mas bajo")

}
if (res < secreto) {

    alert("El numero es mas alto")
}
