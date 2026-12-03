```javascript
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


// ==========================================
// CARGAR PICTOGRAMAS
// ==========================================

async function cargarPictogramas() {

    try {

        let pictogramas = [];


        // ==========================================
        // BUSCAR MODIFICACIONES
        // ==========================================

        const datosGuardados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );


        if (datosGuardados) {

            pictogramas =
                JSON.parse(datosGuardados);

        } else {

            // ==========================================
            // CARGAR DESDE JSON
            // ==========================================

            const respuesta =
                await fetch(
                    "datos/pictogramas.json"
                );

            if (!respuesta.ok) {
                throw new Error(
                    "No se pudo cargar pictogramas.json"
                );
            }

            pictogramas =
                await respuesta.json();

        }


        // ==========================================
        // FILTRAR POR CATEGORÍA
        // ==========================================

        pictogramas =
            pictogramas.filter(function(pictograma) {

                return String(
                    pictograma.id_categoria
                ) === String(categoria);

            });


        contenedor.innerHTML = "";


        // ==========================================
        // SI NO HAY PICTOGRAMAS
        // ==========================================

        if (pictogramas.length === 0) {

            contenedor.innerHTML = `
                <p>
                    No hay pictogramas
                    en esta categoría.
                </p>
            `;

            return;
        }


        // ==========================================
        // MOSTRAR PICTOGRAMAS
        // ==========================================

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


                const textoVoz =
                    pictograma.texto_voz ||
                    pictograma.palabra ||
                    pictograma.nombre;


                tarjeta.innerHTML = `

                    <img
                        src="imagenes/${pictograma.imagen}"
                        alt="${pictograma.nombre}">

                    <span>
                        ${pictograma.nombre}
                    </span>

                    <small>
                        Palabra:
                        ${textoVoz}
                    </small>

                    <button
                        class="boton-editar-pictograma">

                        ✏️ EDITAR

                    </button>

                `;


                const botonEditar =
                    tarjeta.querySelector(
                        ".boton-editar-pictograma"
                    );


                botonEditar.onclick =
                    function(evento) {

                        evento.stopPropagation();

                        editarPictograma(
                            pictograma.id_pictograma
                        );

                    };


                contenedor.appendChild(
                    tarjeta
                );

            }
        );


    } catch (error) {

        console.error(
            "Error al cargar pictogramas:",
            error
        );


        contenedor.innerHTML = `
            <p>
                No se pudieron cargar
                los pictogramas.
            </p>
        `;

    }

}


// ==========================================
// EDITAR PICTOGRAMA
// ==========================================

function editarPictograma(id) {

    location.href =
        "editar-pictograma.html?id="
        + id;

}


// ==========================================
// INICIAR
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    cargarPictogramas
);
```
