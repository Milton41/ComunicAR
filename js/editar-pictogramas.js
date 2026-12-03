const contenedor =
    document.getElementById(
        "contenedor-categorias-edicion"
    );


fetch("php/categorias.php")

    .then(function(respuesta) {
        return respuesta.json();
    })

    .then(function(categorias) {

        categorias.forEach(function(categoria) {

            const tarjeta =
                document.createElement("button");

            tarjeta.classList.add(
                "tarjeta"
            );


            tarjeta.innerHTML = `

                <img
                    src="imagenes/${categoria.imagen}">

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

    })

    .catch(function(error) {

        console.error(error);

        contenedor.innerHTML = `
            <p>
                No se pudieron cargar
                las categorías.
            </p>
        `;

    });