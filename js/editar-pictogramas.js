```javascript
const contenedor =
    document.getElementById(
        "contenedor-categorias-edicion"
    );


// ==========================================
// CARGAR CATEGORÍAS
// ==========================================

async function cargarCategorias() {

    try {

        const respuesta =
            await fetch("datos/categorias.json");

        if (!respuesta.ok) {
            throw new Error(
                "No se pudo cargar categorias.json"
            );
        }

        const categorias =
            await respuesta.json();

        contenedor.innerHTML = "";


        categorias.forEach(function(categoria) {

            const tarjeta =
                document.createElement("button");

            tarjeta.classList.add(
                "tarjeta"
            );


            tarjeta.innerHTML = `

                <img
                    src="imagenes/${categoria.imagen}"
                    alt="${categoria.nombre}">

                <span>
                    ${categoria.nombre}
                </span>

                <small>
                    EDITAR
                </small>

            `;


            tarjeta.onclick = function() {

                location.href =
                    "editar-lista-pictogramas.html?categoria="
                    + categoria.id_categoria;

            };


            contenedor.appendChild(
                tarjeta
            );

        });

    } catch (error) {

        console.error(
            "Error al cargar categorías:",
            error
        );

        contenedor.innerHTML = `
            <p>
                No se pudieron cargar
                las categorías.
            </p>
        `;

    }

}


// ==========================================
// INICIAR
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    cargarCategorias
);
```
