
        let leer= prompt("Ingresa un numero decimal:");
let num = parseFloat(leer );

if (isNaN(num )) {

    alert("ingresa un numero");
  
  }
  else 
  {  
  
  let decimal = Math.trunc(num);
  console.log("El numero original es:", num)
    console.log("El numero redondeado hacia abajo es:", decimal);
  
  }
  