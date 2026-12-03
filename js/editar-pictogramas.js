```javascript
const contenedor = document.getElementById(
    "contenedor-categorias-edicion"
);


// ==========================================
// CARGAR CATEGORÍAS
// ==========================================

fetch("datos/categorias.json")
    .then(function(respuesta) {

        if (!respuesta.ok) {
            throw new Error(
                "No se pudo cargar categorias.json"
            );
        }

        return respuesta.json();

    })
    .then(function(categorias) {

        console.log(
            "Categorías para edición:",
            categorias
        );

        contenedor.innerHTML = "";


        categorias.forEach(function(categoria) {

            const tarjeta =
                document.createElement("button");


            tarjeta.classList.add(
                "tarjeta"
            );


            tarjeta.type = "button";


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


            tarjeta.addEventListener(
                "click",
                function() {

                    window.location.href =
                        "editar-lista-pictogramas.html?categoria="
                        + categoria.id_categoria;

                }
            );


            contenedor.appendChild(
                tarjeta
            );

        });

    })
    .catch(function(error) {

        console.error(
            "ERROR:",
            error
        );


        contenedor.innerHTML = `

            <p>
                No se pudieron cargar
                las categorías.
            </p>

        `;

    });
```
