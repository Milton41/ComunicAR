const contenedor = document.getElementById(
    "contenedor-pictogramas-edicion"
);

const parametros =
    new URLSearchParams(
        window.location.search
    );

const categoria =
    parametros.get("categoria");


// ========================================
// CARGAR PICTOGRAMAS
// ========================================

async function cargarLista() {

    try {

        let pictogramas = [];


        // ========================================
        // BUSCAR PERSONALIZADOS
        // ========================================

        const personalizados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );


        if (personalizados) {

            try {

                pictogramas =
                    JSON.parse(
                        personalizados
                    );

            } catch (error) {

                console.error(
                    "Error en localStorage:",
                    error
                );
            }
        }


        // ========================================
        // SI NO HAY PERSONALIZADOS,
        // USAR JSON ORIGINAL
        // ========================================

        if (
            !Array.isArray(pictogramas) ||
            pictogramas.length === 0
        ) {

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


        console.log(
            "Pictogramas disponibles:",
            pictogramas
        );


        // ========================================
        // FILTRAR CATEGORÍA
        // ========================================

        const pictogramasCategoria =
            pictogramas.filter(
                function(pictograma) {

                    return String(
                        pictograma.id_categoria
                    ) === String(
                        categoria
                    );

                }
            );


        contenedor.innerHTML = "";


        if (
            pictogramasCategoria.length === 0
        ) {

            contenedor.innerHTML = `
                <p>
                    No hay pictogramas
                    en esta categoría.
                </p>
            `;

            return;
        }


        // ========================================
        // MOSTRAR PICTOGRAMAS
        // ========================================

        pictogramasCategoria.forEach(
            function(pictograma) {

                const tarjeta =
                    document.createElement("div");

                tarjeta.classList.add(
                    "tarjeta",
                    "tarjeta-edicion"
                );


                tarjeta.innerHTML = `
                    <img
                        src="imagenes/${pictograma.imagen}"
                        alt="${pictograma.nombre}">

                    <span>
                        ${pictograma.nombre}
                    </span>

                    <small>
                        Palabra:
                        ${pictograma.texto_voz}
                    </small>

                    <button
                        type="button"
                        class="boton-editar-pictograma">
                        ✏️ EDITAR
                    </button>
                `;


                const botonEditar =
                    tarjeta.querySelector(
                        ".boton-editar-pictograma"
                    );


                botonEditar.addEventListener(
                    "click",
                    function() {

                        window.location.href =
                            "editar-pictograma.html?id="
                            + pictograma.id_pictograma;

                    }
                );


                contenedor.appendChild(
                    tarjeta
                );

            }
        );

    } catch (error) {

        console.error(
            "ERROR:",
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


cargarLista();
