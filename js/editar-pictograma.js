const parametros =
    new URLSearchParams(
        window.location.search
    );


const id =
    parametros.get("id");


const nombre =
    document.getElementById("nombre");


const palabra =
    document.getElementById("palabra");


const imagen =
    document.getElementById("imagen");


const vista =
    document.getElementById(
        "imagen-pictograma"
    );


// ==========================================
// CARGAR PICTOGRAMA
// ==========================================

fetch("datos/pictogramas.json")
    .then(function(respuesta) {

        if (!respuesta.ok) {
            throw new Error(
                "No se pudo cargar pictogramas.json"
            );
        }

        return respuesta.json();

    })
    .then(function(pictogramas) {

        console.log(
            "ID recibido:",
            id
        );


        // ==========================================
        // BUSCAR SI YA HAY CAMBIOS GUARDADOS
        // ==========================================

        const datosGuardados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );


        if (datosGuardados) {

            pictogramas =
                JSON.parse(datosGuardados);

        }


        // ==========================================
        // BUSCAR PICTOGRAMA
        // ==========================================

        const pictograma =
            pictogramas.find(
                function(item) {

                    return String(
                        item.id_pictograma
                    ) === String(id);

                }
            );


        console.log(
            "Pictograma encontrado:",
            pictograma
        );


        if (!pictograma) {

            alert(
                "No se encontró el pictograma."
            );

            return;
        }


        // ==========================================
        // CARGAR CAMPOS
        // ==========================================

        nombre.value =
            pictograma.nombre;


        palabra.value =
            pictograma.texto_voz;


        imagen.value =
            pictograma.imagen;


        // ==========================================
        // MOSTRAR IMAGEN
        // ==========================================

        vista.innerHTML = `

            <img
                src="imagenes/${pictograma.imagen}"
                alt="${pictograma.nombre}">

        `;

    })
    .catch(function(error) {

        console.error(
            "ERROR:",
            error
        );


        alert(
            "No se pudo cargar el pictograma."
        );

    });


// ==========================================
// VISTA PREVIA DE IMAGEN
// ==========================================

imagen.addEventListener(
    "input",
    function() {

        if (
            imagen.value.trim() === ""
        ) {

            vista.innerHTML = "";

            return;

        }


        vista.innerHTML = `

            <img
                src="imagenes/${imagen.value.trim()}"
                alt="Vista previa">

        `;

    }
);


// ==========================================
// GUARDAR CAMBIOS
// ==========================================

document.getElementById(
    "guardar"
).addEventListener(
    "click",
    async function() {

        // ==========================================
        // OBTENER DATOS
        // ==========================================

        const nuevoNombre =
            nombre.value.trim();


        const nuevaPalabra =
            palabra.value.trim();


        const nuevaImagen =
            imagen.value.trim();


        // ==========================================
        // VALIDAR CAMPOS
        // ==========================================

        if (
            nuevoNombre === "" ||
            nuevaPalabra === "" ||
            nuevaImagen === ""
        ) {

            alert(
                "Completá todos los campos."
            );

            return;
        }


        // ==========================================
        // CONFIRMAR
        // ==========================================

        const confirmar =
            confirm(
                "¿Querés guardar los cambios?"
            );


        if (!confirmar) {
            return;
        }


        try {

            let pictogramas = [];


            // ==========================================
            // BUSCAR DATOS PERSONALIZADOS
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
                // CARGAR JSON ORIGINAL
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
            // BUSCAR PICTOGRAMA
            // ==========================================

            const posicion =
                pictogramas.findIndex(
                    function(item) {

                        return String(
                            item.id_pictograma
                        ) === String(id);

                    }
                );


            if (posicion === -1) {

                alert(
                    "No se encontró el pictograma."
                );

                return;
            }


            // ==========================================
            // MODIFICAR
            // ==========================================

            pictogramas[posicion].nombre =
                nuevoNombre;


            pictogramas[posicion].texto_voz =
                nuevaPalabra;


            pictogramas[posicion].imagen =
                nuevaImagen;


            // ==========================================
            // GUARDAR
            // ==========================================

            localStorage.setItem(
                "pictogramasPersonalizados",
                JSON.stringify(pictogramas)
            );


            console.log(
                "Pictograma guardado:",
                pictogramas[posicion]
            );


            alert(
                "✅ Cambios guardados correctamente."
            );


            // ==========================================
            // VOLVER A LA LISTA
            // ==========================================

            history.back();

        } catch (error) {

            console.error(
                "ERROR AL GUARDAR:",
                error
            );


            alert(
                "No se pudieron guardar los cambios."
            );

        }

    }
);
`
