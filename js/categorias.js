const contenedor = document.getElementById("contenedor-categorias");

async function cargarCategorias() {

    try {

        console.log("Cargando categorías desde JSON...");

        const respuesta = await fetch("datos/categorias.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar categorias.json");
        }

        const categorias = await respuesta.json();

        console.log("Categorías recibidas:", categorias);

        contenedor.innerHTML = "";

        categorias.forEach(categoria => {

            const tarjeta = document.createElement("button");

            tarjeta.classList.add("tarjeta");

            tarjeta.innerHTML = `
                <img src="imagenes/${categoria.imagen}" alt="${categoria.nombre}">
                <span>${categoria.nombre}</span>
            `;

            tarjeta.onclick = function() {

                window.location.href =
                    "mensaje.html?categoria=" +
                    categoria.id_categoria;

            };

            contenedor.appendChild(tarjeta);

        });

    } catch (error) {

        console.error("Error al cargar categorías:", error);

        contenedor.innerHTML =
            "<p>No se pudieron cargar las categorías.</p>";

    }

}

document.addEventListener("DOMContentLoaded", cargarCategorias);
