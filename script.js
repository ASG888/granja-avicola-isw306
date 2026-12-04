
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

// Obtener el formulario
const formulario = document.getElementById("formulario-pedido");

// Comprobar que el formulario existe en la página
if (formulario) {
    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nombre = document.getElementById("nombre-cliente").value;
        const correo = document.getElementById("correo-cliente").value;
        const producto = document.getElementById("tipo-producto").value;
        const cantidad = document.getElementById("cantidad-estimada").value;

        if (!validarCampo(nombre)) {
            mostrarMensaje("Debe ingresar su nombre.", "mensaje-error");
            return;
        }

        if (!validarCorreo(correo.trim())) {
            mostrarMensaje("Debe ingresar un correo electrónico válido.", "mensaje-error");
            return;
        }

        if (!validarCampo(producto)) {
            mostrarMensaje("Debe seleccionar un producto.", "mensaje-error");
            return;
        }

        if (!validarCampo(cantidad) || Number(cantidad) < 1 || !Number.isInteger(Number(cantidad))) {
            mostrarMensaje("Debe ingresar una cantidad entera mayor que cero.", "mensaje-error");
            return;
        }

        mostrarMensaje("Solicitud validada correctamente.", "mensaje-exito");

        formulario.reset();
    });
}

// Función para filtrar los productos
function filtrarProductos(busqueda, productos) {
    let encontrados = 0;

    productos.forEach(function(producto) {
        const texto = producto.textContent.toLowerCase();

        if (texto.includes(busqueda.toLowerCase().trim())) {
            producto.hidden = false;
            encontrados++;
        } else {
            producto.hidden = true;
        }
    });

    document.getElementById("sin-resultados").hidden = encontrados > 0;
}

// Obtener el buscador y la lista de productos
const buscador = document.getElementById("buscar-producto");
const listaProductos = document.querySelectorAll(".lista-productos li");

// Detectar cuando el usuario escribe
if (buscador) {
    buscador.addEventListener("input", function() {
        filtrarProductos(buscador.value, listaProductos);
    });
}
