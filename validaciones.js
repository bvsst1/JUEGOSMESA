document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registroForm");
    const alertaContainer = document.getElementById("mensajeAlerta");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que la página se recargue
        alertaContainer.innerHTML = ""; // Limpiar alertas previas

        // Captura de valores
        const nombre = document.getElementById("nombreCompleto").value.trim();
        const usuario = document.getElementById("nombreUsuario").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();
        const fechaNac = document.getElementById("fechaNacimiento").value;
        // La dirección es opcional, no necesitamos validarla para rechazar el form

        let errores = [];

        // 1. Validar campos vacíos (excepto dirección)
        if (!nombre || !usuario || !email || !password || !confirmPassword || !fechaNac) {
            errores.push("Todos los campos marcados con (*) son obligatorios.");
        }

        // 2. Validar formato de correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email)) {
            errores.push("El correo electrónico no tiene un formato válido.");
        }

        // 3. Validar longitud de contraseña (entre 6 y 18 caracteres)
        if (password && (password.length < 6 || password.length > 18)) {
            errores.push("La contraseña debe tener entre 6 y 18 caracteres.");
        }

        // 4. Validar contenido de contraseña (al menos 1 mayúscula y 1 número)
        const passRegex = /^(?=.*[A-Z])(?=.*\d).+$/;
        if (password && !passRegex.test(password)) {
            errores.push("La contraseña debe contener al menos una letra mayúscula y un número.");
        }

        // 5. Validar que las contraseñas coincidan
        if (password && confirmPassword && password !== confirmPassword) {
            errores.push("Las contraseñas no coinciden.");
        }

        // 6. Validar edad (mínimo 13 años)
        if (fechaNac) {
            const fechaNacimientoDate = new Date(fechaNac);
            const hoy = new Date();
            let edad = hoy.getFullYear() - fechaNacimientoDate.getFullYear();
            const mes = hoy.getMonth() - fechaNacimientoDate.getMonth();
            
            if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimientoDate.getDate())) {
                edad--;
            }
            if (edad < 13) {
                errores.push("Debes tener al menos 13 años para registrarte.");
            }
        }

        // Manipulación dinámica del DOM para mostrar resultados
        if (errores.length > 0) {
            let htmlErrores = `<div class="alert alert-danger" role="alert"><ul>`;
            errores.forEach(err => {
                htmlErrores += `<li>${err}</li>`;
            });
            htmlErrores += `</ul></div>`;
            alertaContainer.innerHTML = htmlErrores;
        } else {
            alertaContainer.innerHTML = `<div class="alert alert-success" role="alert">¡Registro completado con éxito, ${nombre}!</div>`;
            form.reset(); // Limpia el formulario automáticamente al tener éxito
        }
    });

    // Acción para el botón de limpiar (Opcional, ya que el type="reset" lo hace, 
    // pero aquí limpiamos también las alertas)
    document.getElementById("btnLimpiar").addEventListener("click", () => {
        alertaContainer.innerHTML = "";
    });
});