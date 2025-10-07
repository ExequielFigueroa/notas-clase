document.getElementById("miformulario").addEventListener (submit, function(e) {
e.preventDefault();

const nombre = document.getElementById("nombre").value.trim();
const email = document.getElementById("email").value.trim();
const veryemail = /^[^\s @]+@[^\s@]+\.[^\s@]+$/;
if(!nombre || !email){
    alert("todos los campos obligatorios");
    return;
}
if(!veryemail.test(email)){ 
    alert("ingrese un valor valido")
    return;
}
});