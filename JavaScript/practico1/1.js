/*let num1 = parseInt(prompt("Ingrese un numero"))
let num2 = parseInt(prompt("Ingrese otro numero"))
num3 = num1 + num2
alert("El resultado es " + num3 )


let num1 = parseInt(prompt("Ingrese el primer numero"))
let num2 = parseInt(prompt("Ingrese el segundo numero"))
let res = (num1 * num2) / 2

alert("El area es " + res)


let edad = prompt("Ingrese su edad")

if (edad >= "18") {

    alert("Sos mayor de edad :p")
}
else{

    alert("Sos menor de edad")
}
   

let pal = prompt("Ingrese una palabra");
let numletras = pal.length;
alert("El numero de letras es: " + numletras);


let num = prompt("Ingrese un numero")
if (num % 2 == 0) {
    alert("Par")
}
else{
    alert("Impar")
}
 

let numeros = []

for(i = 0; i<5; i++) {
    numeros[i] = parsefloat(prompt("Ingrese un numero"))
}
for(i=0; i<5; i++) {
    if(numeros[i] > mayor){
        mayor = numeros[i]
    }
}
alert(mayor)


let i = 0
var letras = 0
var array = ["peregil", "Trigo", "Milanesa", "Mono", "Tierra"]
for (i = 0; i<5;i++){
    letras = array[i].length;
    if (letras >= 5){
        alert(array[i]);
    }
}

 */

let rev = prompt("Ingrese una palabra");
let reve = rev.split("").reverse().join("");
alert("La palabra dada vuelta es " + reve);