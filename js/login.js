function iniciarSesion(){

    const correo =
        document.getElementById("correo").value;

    const password =
        document.getElementById("password").value;

    if(correo === "" || password === ""){

        alert("Debes completar todos los campos");
        return;
    }

    alert("Inicio de sesión exitoso");

    window.location.href = "dashboard.html";
}
function validarPassword(){

    const password =
        document.getElementById("password").value;

    const confirmar =
        document.getElementById("confirmar").value;

    const mensaje =
        document.getElementById("mensajeError");

    // Limpiar mensaje anterior
    mensaje.textContent = "";

    // Validar longitud mínima

    if(password.length < 8){

        mensaje.style.color = "#e53935";

        mensaje.textContent =
            "La contraseña debe tener al menos 8 caracteres";

        return;
    }

    // Validar coincidencia

    if(password !== confirmar){

        mensaje.style.color = "#e53935";

        mensaje.textContent =
            "Las contraseñas no coinciden";

        return;
    }

    // Contraseñas correctas

    mensaje.style.color = "#2E7D32";

    mensaje.textContent =
        "✓ Contraseña válida y actualizada correctamente";

    setTimeout(() => {

        window.location.href = "login.html";

    }, 2000);

}