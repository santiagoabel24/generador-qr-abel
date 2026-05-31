function generarQR() {
    const contenedor = document.getElementById("contenedorQR");
    const inputLink = document.getElementById("linkInput");
    
    // Obtener el valor quitando espacios innecesarios al inicio o final
    const enlace = inputLink.value.trim();

    // Validación por si el usuario le da al botón sin escribir nada
    if (enlace === "") {
        alert("Por favor, introduce o pega un enlace primero.");
        return;
    }

    // 1. Limpiar el contenedor (quitar el texto placeholder o el QR anterior)
    contenedor.innerHTML = "";
    contenedor.style.borderStyle = "solid"; // Cambia el borde punteado a sólido al tener el QR

    // 2. Generar el nuevo código QR dentro de la caja
    new QRCode(contenedor, {
        text: enlace,
        width: 200,
        height: 200,
        colorDark : "#2c3e50", // Color del código QR
        colorLight : "#ffffff", // Color de fondo del QR
        correctLevel : QRCode.CorrectLevel.H // Nivel de corrección de errores alto
    });
}