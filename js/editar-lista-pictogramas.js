(function() {

    const contenedor = document.getElementById(
        "contenedor-pictogramas-edicion"
    );

    const parametros =
        new URLSearchParams(window.location.search);

    const categoria =
        parametros.get("categoria");


    async function cargarLista() {

        try {

            // Cargar los 42 pictogramas originales
            const respuesta = await fetch(
                "datos/pictogramas.json"
            );

            if (!respuesta.ok) {
                throw new Error(
                    "No se pudo cargar pictogramas.json"
                );
            }

            let pictogramas = await respuesta.json();


            // Buscar los cambios guardados
            const personalizados = localStorage.getItem(
                "pictogramasPersonalizados"
            );

            if (personalizados) {

                const listaPersonalizada =
                    JSON.parse(personalizados);

                // Reemplazar solamente los pictogramas modificados
                listaPersonalizada.forEach(function(modificado) {

                    const indice = pictogramas.findIndex(
                        function(original) {
                            return String(
                                original.id_pictograma
                            ) === String(
                                modificado.id_pictograma
                            );
                        }
                    );

                    if (indice !== -1) {
                        pictogramas[indice] = modificado;
                    }

                });
            }


            console.log(
                "Pictogramas cargados:",
                pictogramas.length
            );


            // Filtrar por categoría
            const pictogramasCategoria =
                pictogramas.filter(function(pictograma) {

                    return String(
                        pictograma.id_categoria
                    ) === String(categoria);

                });


            contenedor.innerHTML = "";


            if (pictogramasCategoria.length === 0) {

                contenedor.innerHTML =
                    "<p>No hay pictogramas en esta categoría.</p>";

                return;
            }


            // Mostrar pictogramas
            pictogramasCategoria.forEach(function(pictograma) {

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
                        Palabra: ${pictograma.texto_voz}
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
                            "editar-pictograma.html?id=" +
                            pictograma.id_pictograma;

                    }
                );


                contenedor.appendChild(tarjeta);

            });

        } catch (error) {

            console.error(
                "Error al cargar pictogramas:",
                error
            );

            contenedor.innerHTML =
                "<p>No se pudieron cargar los pictogramas.</p>";
        }
    }


    cargarLista();

})();
