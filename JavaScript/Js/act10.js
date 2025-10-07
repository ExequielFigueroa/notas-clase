let leer= prompt("Ingresa un numero:");
let num = parseFloat(leer );

if (isNaN(num )) {

  alert("ingresa un numero");

}
else 
{  

let raiz = Math.cbrt(num);
  console.log("la raiz cubica es:", raiz);

}