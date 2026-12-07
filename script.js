
// =========================================
// BASE DE DATOS DE PRODUCTOS
// =========================================

const unidades = {
    1: {
        nombre: "A220",
        productos: [
            "Door Liners",
            "Sidewalls",
            "Ceilings",
            "BOP (Panel)",
            "Shiploose",
            "Galleys",
            "Small Monuments",
            "Cargo Panels",
            "LAVS",
            "Dual LAVS"
        ]
    },

    2: {
        nombre: "BOEING",
        productos: [
            "Ceilings",
            "Cargo Liners",
            "Door Liners",
            "Doorway Liners"
        ]
    },

    3: {
        nombre: "COMAC",
        productos: [
            "Galleys",
            "LAVS",
            "Dual LAVS"
        ]
    },

    4: {
        nombre: "AIRBUS",
        productos: [
            "Doors",
            "Countertops"
        ]
    }
};


// =========================================
// SELECCIONAR UNIDAD
// =========================================

function seleccionarUnidad(numero) {

    const contenedor = document.querySelector(".units-container");
    const tarjetas = document.querySelectorAll(".unit-card");

    tarjetas.forEach(function(tarjeta) {
        tarjeta.classList.remove("selected");
    });

    const unidadSeleccionada = tarjetas[numero - 1];

    unidadSeleccionada.classList.add("selected");

    contenedor.classList.add("expanded");

    // Generar productos de la unidad seleccionada

    const contenedorProductos =
        unidadSeleccionada.querySelector(".products");

    const productos = unidades[numero].productos;

    contenedorProductos.innerHTML = "";

    productos.forEach(function(producto) {

        const boton = document.createElement("button");

        boton.classList.add("product-button");
        boton.textContent = producto;

        boton.onclick = function(event) {
            seleccionarProducto(event, producto);
        };

        contenedorProductos.appendChild(boton);

    });

}


// =========================================
// MINIMIZAR UNIDAD
// =========================================

function minimizarUnidad(event) {

    event.stopPropagation();

    const contenedor = document.querySelector(".units-container");
    const tarjetas = document.querySelectorAll(".unit-card");

    tarjetas.forEach(function(tarjeta) {

        tarjeta.classList.remove("selected");

        const detalles = tarjeta.querySelector(".product-details");

        detalles.classList.remove("active");

    });

    contenedor.classList.remove("expanded");

}


// =========================================
// SELECCIONAR PRODUCTO
// =========================================

function seleccionarProducto(event, producto) {

    event.stopPropagation();

    const unidad = event.target.closest(".unit-card");

    const detalles = unidad.querySelector(".product-details");

    const titulo = detalles.querySelector(".product-detail-title");

    const descripcion = detalles.querySelector(".product-detail-description");

    titulo.textContent = producto;

    descripcion.textContent =
        "Aquí colocaremos la información detallada de " +
        producto +
        ", incluyendo descripción, características, proceso de fabricación y ubicación dentro de la planta.";

    detalles.classList.add("active");

}


// =========================================
// CERRAR PRODUCTO
// =========================================

function cerrarProducto() {

    const panel = document.getElementById("product-info");

    panel.style.display = "none";

}

// =========================================
// VOLVER A LA LISTA DE PRODUCTOS
// =========================================

function volverProductos(event) {

    event.stopPropagation();

    const unidad = event.target.closest(".unit-card");

    const detalles = unidad.querySelector(".product-details");

    detalles.classList.remove("active");

}

