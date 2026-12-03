const contenedor =
    document.getElementById(
        "contenedor-pictogramas-edicion"
    );


const parametros =
    new URLSearchParams(
        window.location.search
    );


const categoria =
    parametros.get("categoria");


fetch(
    "php/pictogramas.php?categoria="
    + categoria
)

    .then(function(respuesta) {

        return respuesta.json();

    })

    .then(function(pictogramas) {

        console.log(
            "Pictogramas:",
            pictogramas
        );


        if (pictogramas.length === 0) {

            contenedor.innerHTML = `
                <p>
                    No hay pictogramas
                    en esta categoría.
                </p>
            `;

            return;
        }


        pictogramas.forEach(
            function(pictograma) {

                const tarjeta =
                    document.createElement(
                        "div"
                    );


                tarjeta.classList.add(
                    "tarjeta",
                    "tarjeta-edicion"
                );


                tarjeta.innerHTML = `

                    <img
                        src="imagenes/${pictograma.imagen}">

                    <span>
                        ${pictograma.nombre}
                    </span>

                    <small>
                        Palabra: 
                        ${pictograma.palabra || pictograma.nombre}
                    </small>

                    <button
                        class="boton-editar-pictograma"
                        onclick="editarPictograma(${pictograma.id_pictograma})">

                        ✏️ EDITAR

                    </button>

                `;


                contenedor.appendChild(
                    tarjeta
                );

            }
        );

    })

    .catch(function(error) {

        console.error(error);

        contenedor.innerHTML = `
            <p>
                No se pudieron cargar
                los pictogramas.
            </p>
        `;

    });


function editarPictograma(id) {

    location.href =
        "editar-pictograma.html?id="
        + id;

}