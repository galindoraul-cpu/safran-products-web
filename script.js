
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

    // Identificar la unidad seleccionada
    const unidad = event.target.closest(".unit-card");

    // Identificar su número
    const tarjetas = Array.from(
        document.querySelectorAll(".unit-card")
    );

    const numeroUnidad = tarjetas.indexOf(unidad) + 1;

    // Obtener el panel de información
    const detalles = unidad.querySelector(".product-details");

    // Actualizar el botón seleccionado
    const botones = unidad.querySelectorAll(".product-button");

    botones.forEach(function(boton) {
        boton.classList.remove("selected");
    });

    event.target.classList.add("selected");

    // Construir la ficha del producto
    detalles.innerHTML = `

        <div class="product-header">

            <span class="product-unit-label">
                ${unidades[numeroUnidad].nombre}
            </span>

            <h2 class="product-detail-title">
                ${producto}
            </h2>

            <p class="product-detail-description">
                Aquí colocaremos la descripción detallada de
                ${producto}, incluyendo su función dentro de la
                aeronave y sus características principales.
            </p>

        </div>

        <div class="product-image-container">

            <div class="product-image-placeholder">
                Imagen del producto
            </div>

        </div>

        <section class="product-section">

            <h3>Características del producto</h3>

            <div class="product-characteristics">

                <div class="characteristic">
                    <strong>Material</strong>
                    <span>Por definir</span>
                </div>

                <div class="characteristic">
                    <strong>Dimensiones</strong>
                    <span>Por definir</span>
                </div>

                <div class="characteristic">
                    <strong>Aplicación</strong>
                    <span>Por definir</span>
                </div>

            </div>

        </section>

        <section class="product-section">

            <h3>Proceso de fabricación</h3>

            <div class="manufacturing-process">
                Información del proceso por definir.
            </div>

        </section>

        <section class="product-section">

            <h3>Ubicación dentro de la planta</h3>

            <div class="plant-layout-placeholder">
                Plano de planta por integrar.
            </div>

        </section>

    `;

    // Mostrar la ficha debajo de los productos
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

