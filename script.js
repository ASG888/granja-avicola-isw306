
 // Función para validar campos obligatorios
function validarCampo(valor) {
    return valor.trim() !== "";
}

// Función para validar el correo electrónico
function validarCorreo(correo) {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formato.test(correo);
}

// Función para mostrar mensajes en la página
function mostrarMensaje(texto, tipo) {
    const mensaje = document.getElementById("mensaje-formulario");

    mensaje.textContent = texto;
    mensaje.className = tipo;
}

function errorDeCampo(campo) {
    const valor = campo.value.trim();
    switch (campo.id) {
        case "nombre-cliente":
            return validarCampo(valor) ? "" : "Escribe tu nombre.";
        case "correo-cliente":
            return validarCorreo(valor) && !campo.validity.typeMismatch
                ? "" : "Escribe un correo válido, por ejemplo ana@ejemplo.com.";
        case "tipo-producto":
            return validarCampo(valor) ? "" : "Selecciona un producto.";
        case "cantidad-estimada":
            return Number.isSafeInteger(Number(valor)) && Number(valor) >= 1
                ? "" : "Indica una cantidad entera de 1 o más.";
        default:
            return "";
    }
}

function actualizarError(campo) {
    const error = errorDeCampo(campo);
    const aviso = document.getElementById("error-" + campo.id);
    aviso.textContent = error;
    aviso.hidden = !error;
    campo.setAttribute("aria-invalid", String(Boolean(error)));
    return Boolean(error);
}

const formulario = document.getElementById("formulario-pedido");
if (formulario) {
    const campos = Array.from(formulario.querySelectorAll("[required]"));
    formulario.addEventListener("input", function(evento) {
        mostrarMensaje("", "");
        if (evento.target.hasAttribute("aria-invalid")) {
            actualizarError(evento.target);
        }
    });

    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();
        const errores = campos.filter(actualizarError);
        if (errores.length) {
            mostrarMensaje(errores.length === 1 ? "Revisa el campo indicado."
                : "Revisa los " + errores.length + " campos indicados.", "mensaje-error");
            errores[0].focus();
            return;
        }

        mostrarMensaje("Solicitud validada correctamente.", "mensaje-exito");
        formulario.reset();
        campos.forEach(campo => campo.removeAttribute("aria-invalid"));
    });
}

function normalizarBusqueda(texto) {
    return texto.trim().toLowerCase().normalize("NFD").replace(/\u0301/g, "");
}

// Función para filtrar los productos
function filtrarProductos(busqueda, productos) {
    const consulta = normalizarBusqueda(busqueda);
    let encontrados = 0;

    productos.forEach(function(producto) {
        const texto = normalizarBusqueda(producto.textContent);

        if (texto.includes(consulta)) {
            producto.hidden = false;
            encontrados++;
        } else {
            producto.hidden = true;
        }
    });

    const estado = document.getElementById("resultados");
    if (!encontrados) {
        estado.textContent = "No se encontraron productos.";
    } else {
        estado.textContent = encontrados === 1 ? "1 producto encontrado"
            : encontrados + " productos encontrados";
    }
}

// Obtener el buscador y la lista de productos
const buscador = document.getElementById("buscar-producto");
const listaProductos = document.querySelectorAll(".lista-productos li");

// Detectar cuando el usuario escribe
if (buscador) {
    filtrarProductos(buscador.value, listaProductos);
    buscador.addEventListener("input", function() {
        filtrarProductos(buscador.value, listaProductos);
    });
}
