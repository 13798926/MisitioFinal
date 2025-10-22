// CAMBIO DE TEMA (claro / oscuro)
const botonTema = document.getElementById("botonTema");

botonTema.addEventListener("click", () => {
    document.body.classList.toggle("dark"); // Alterna la clase 'dark' en el body [cite: 211, 182]
});

// FORMULARIO DE CONTACTO
const form = document.getElementById("formContacto");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");
const errorMensaje = document.getElementById("error-mensaje");

// Contratos rápidos:
// - Nombre: solo letras (incluye letras acentuadas), espacios, guiones y apóstrofo. Longitud 2-60.
// - Correo: formato estándar de correo compatible con la mayoría de validaciones en frontend.

// Regex para nombre: acepta letras unicode, espacios, guion y apóstrofo
const nombreRegex = /^[\p{L}][\p{L} '\-]{0,58}[\p{L}]$/u; // entre 2 y 60 caracteres, no empieza/termina en espacio

// Regex para email (no 100% perfecta pero suficientemente estricta para UX):
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function clearErrors() {
    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";
    resultado.textContent = "";
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const nombreVal = nombre.value.trim();
    const correoVal = correo.value.trim();
    const mensajeVal = mensaje.value.trim();

    let hasError = false;

    // Validar nombre
    if (nombreVal === "") {
        errorNombre.textContent = "Por favor ingresa tu nombre.";
        hasError = true;
    } else if (!nombreRegex.test(nombreVal)) {
        errorNombre.textContent = "El nombre solo debe contener letras, espacios, guiones o apóstrofos.";
        hasError = true;
    }

    // Validar correo
    if (correoVal === "") {
        errorCorreo.textContent = "Por favor ingresa tu correo electrónico.";
        hasError = true;
    } else if (!emailRegex.test(correoVal)) {
        errorCorreo.textContent = "Correo electrónico no válido.";
        hasError = true;
    }

    // Validar mensaje
    if (mensajeVal === "") {
        errorMensaje.textContent = "Por favor escribe un mensaje.";
        hasError = true;
    }

    if (hasError) {
        resultado.textContent = "Corrige los errores en el formulario.";
        resultado.style.color = "red";
        return;
    }

    // Si llegamos aquí, todo es válido
    resultado.textContent = "Mensaje enviado correctamente.";
    resultado.style.color = "green";

    // Guardar el nombre de usuario en LocalStorage (solo el nombre)
    try {
        localStorage.setItem("nombreUsuario", nombreVal);
    } catch (err) {
        // Si falla storage, no bloquear al usuario
        console.warn("No se pudo guardar en LocalStorage:", err);
    }

    form.reset();
});

// Validación en tiempo real (mientras el usuario escribe)
function validateNombreField() {
    const val = nombre.value.trim();
    if (val === "") {
        errorNombre.textContent = ""; // no mostrar error hasta submit
        nombre.classList.remove('invalid');
        return;
    }
    if (!nombreRegex.test(val)) {
        errorNombre.textContent = "El nombre solo debe contener letras, espacios, guiones o apóstrofos.";
        nombre.classList.add('invalid');
    } else {
        errorNombre.textContent = "";
        nombre.classList.remove('invalid');
    }
}

function validateCorreoField() {
    const val = correo.value.trim();
    if (val === "") {
        errorCorreo.textContent = "";
        correo.classList.remove('invalid');
        return;
    }
    if (!emailRegex.test(val)) {
        errorCorreo.textContent = "Correo electrónico no válido.";
        correo.classList.add('invalid');
    } else {
        errorCorreo.textContent = "";
        correo.classList.remove('invalid');
    }
}

function validateMensajeField() {
    const val = mensaje.value.trim();
    if (val === "") {
        errorMensaje.textContent = "";
        mensaje.classList.remove('invalid');
        return;
    }
    // Aquí podríamos añadir más reglas (longitud mínima), por ahora limpiar
    errorMensaje.textContent = "";
    mensaje.classList.remove('invalid');
}

nombre.addEventListener('input', validateNombreField);
correo.addEventListener('input', validateCorreoField);
mensaje.addEventListener('input', validateMensajeField);
