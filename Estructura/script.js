document.getElementById("loginForm").addEventListener("submit", function(e) {
e.preventDefault();

    const email = document.getElementById("inputEmail").value;
    const password = document.getElementById("inputPassword").value;
    const message = document.getElementById("message").value;

   

  
    const correo_valido = "exequielfigueroa@escuelasproa.edu.ar";
    const contraseña_valida = "gatop"
    
    if(email == correo_valido && password == contraseña_valida){
        Swal.fire({
            title: "Entraste correctamente!",
            icon: "success",
            draggable: true
          });
    }else{
        Swal.fire({
            icon: "error",
            title: "Quien eres?",
            text: "Contraseña o Usuario incorrecto",
          });
    }




});