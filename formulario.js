document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulario"); 

    // Funciones de validación para cada campo del formulario
    const validarNombre = valor => valor.trim().length >= 3; // Verifica que el nombre tenga al menos 3 caracteres
    const validarCorreo = valor => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor); // Verifica que el correo tenga un formato válido
    const validarTelefono = valor => /^[0-9]{10,}$/.test(valor); // Verifica que el teléfono tenga al menos 10 dígitos numéricos
    const validarMensaje = valor => valor.trim().length >= 10; // Verifica que el mensaje tenga al menos 10 caracteres

    // Validación en tiempo real mientras el usuario escribe en los campos
    form.nombre.addEventListener("input", () => {
        document.getElementById("error-nombre").textContent =
            validarNombre(form.nombre.value) ? "" : "Mínimo 3 caracteres."; 
    });
    form.correo.addEventListener("input", () => {
        document.getElementById("error-correo").textContent =
            validarCorreo(form.correo.value) ? "" : "Formato inválido."; 
    });
    form.telefono.addEventListener("input", () => {
        document.getElementById("error-telefono").textContent =
            validarTelefono(form.telefono.value) ? "" : "Solo números, mínimo 10 dígitos."; 
    });
    form.mensaje.addEventListener("input", () => {
        document.getElementById("error-mensaje").textContent =
            validarMensaje(form.mensaje.value) ? "" : "Mínimo 10 caracteres."; 
    });

    // Manejo del evento de envío del formulario
    form.addEventListener("submit", async e => {
        e.preventDefault(); // Previene el comportamiento por defecto de recargar la página

        // Limpiar mensajes de error previos
        document.getElementById("error-nombre").textContent = '';
        document.getElementById("error-correo").textContent = '';
        document.getElementById("error-telefono").textContent = '';
        document.getElementById("error-mensaje").textContent = '';

        let hasError = false; // Bandera para verificar si hay errores

        // Validar campos vacíos y mostrar mensajes de error si es necesario
        if (!form.nombre.value.trim()) {
            document.getElementById("error-nombre").textContent = 'El nombre es obligatorio.';
            hasError = true;
        }
        if (!form.correo.value.trim()) {
            document.getElementById("error-correo").textContent = 'El correo electrónico es obligatorio.';
            hasError = true;
        }
        if (!form.telefono.value.trim()) {
            document.getElementById("error-telefono").textContent = 'El teléfono es obligatorio.';
            hasError = true;
        }
        if (!form.mensaje.value.trim()) {
            document.getElementById("error-mensaje").textContent = 'El mensaje es obligatorio.';
            hasError = true;
        }

        // Validación final antes de enviar
        if (hasError || !validarNombre(form.nombre.value) ||
            !validarCorreo(form.correo.value) ||
            !validarTelefono(form.telefono.value) ||
            !validarMensaje(form.mensaje.value)) {

            // Muestra un mensaje de error si hay campos inválidos
            Swal.fire({
                icon: "error",
                title: "Campos inválidos",
                text: "Por favor corrige los errores antes de enviar."
            });
            return; // Detiene el envío si hay errores
        }

        // Datos a enviar al servidor
        let datos = {
            nombre: form.nombre.value,
            correo: form.correo.value,
            telefono: form.telefono.value,
            mensaje: form.mensaje.value
        };

        try {
            // Enviar los datos al servidor usando fetch
            let resp = await fetch("guardar_mensaje.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(datos) // Convierte los datos a JSON
            });

            let json = await resp.json(); // Espera la respuesta del servidor en formato JSON

            // Muestra un mensaje de éxito o error basado en la respuesta del servidor
            if (json.status === "success") {
                Swal.fire({
                    icon: "success",
                    title: "Enviado",
                    text: json.message
                });
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: json.message
                });
            }

        } catch (err) {
            // Muestra un mensaje de error si la solicitud falla
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo enviar el mensaje."
            });
        }
    });

    // Funcionalidad para limpiar el formulario
    document.getElementById("limpiar").addEventListener("click", () => {
        form.reset(); // Restablece todos los campos del formulario a su estado inicial
        // Limpiar mensajes de error
        document.getElementById("error-nombre").textContent = '';
        document.getElementById("error-correo").textContent = '';
        document.getElementById("error-telefono").textContent = '';
        document.getElementById("error-mensaje").textContent = '';
    });
});