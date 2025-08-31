// Espera a que todo el contenido del HTML se cargue antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function() {
    // Carga el nombre de usuario localStorage
    const usuario = localStorage.getItem('usuario');
        // Encuentra el elemento en la barra de navegación por su id
        const elementoUsuario = document.getElementById('nombre-usuario');
        // Actualiza el contenido del elemento con el nombre del usuario
        elementoUsuario.textContent = usuario;
    }); 
    //Esto es nuevo



document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("autos").addEventListener("click", function() {
        localStorage.setItem("catID", 101);
        window.location = "products.html"
    });
    document.getElementById("juguetes").addEventListener("click", function() {
        localStorage.setItem("catID", 102);
        window.location = "products.html"
    });
    document.getElementById("muebles").addEventListener("click", function() {
        localStorage.setItem("catID", 103);
        window.location = "products.html"
    });
});

if (!localStorage.getItem('sesionIniciada')) {
        alert("Por favor, inicia sesión.");
         window.location.href = "login.html";
}