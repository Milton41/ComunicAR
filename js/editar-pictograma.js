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

async function cargarPictograma() {

    try {

        let pictogramas = [];


        // ==========================================
        // BUSCAR PICTOGRAMAS PERSONALIZADOS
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


        if (!pictograma) {

            alert(
                "No se encontró el pictograma."
            );

            return;
        }


        console.log(
            "Pictograma encontrado:",
            pictograma
        );


        // ==========================================
        // CARGAR DATOS EN EL FORMULARIO
        // ==========================================

        nombre.value =
            pictograma.nombre;


        palabra.value =
            pictograma.texto_voz ||
            pictograma.palabra ||
            pictograma.nombre;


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

    } catch (error) {

        console.error(
            "Error al cargar pictograma:",
            error
        );

        alert(
            "No se pudo cargar el pictograma."
        );

    }

}


// ==========================================
// ACTUALIZAR VISTA DE IMAGEN
// ==========================================

imagen.addEventListener(
    "input",
    function() {

        const nombreImagen =
            imagen.value.trim();


        if (nombreImagen === "") {

            vista.innerHTML = "";

            return;
        }


        vista.innerHTML = `

            <img
                src="imagenes/${nombreImagen}"
                alt="Vista previa">

        `;

    }
);


// ==========================================
// GUARDAR CAMBIOS
// ==========================================

document.getElementById(
    "guardar"
).onclick = async function() {


    const nuevoNombre =
        nombre.value.trim();


    const nuevaPalabra =
        palabra.value.trim();


    const nuevaImagen =
        imagen.value.trim();


    // ==========================================
    // VALIDAR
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
        // OBTENER DATOS ACTUALES
        // ==========================================

        const datosGuardados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );


        if (datosGuardados) {

            pictogramas =
                JSON.parse(datosGuardados);

        } else {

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
        // ACTUALIZAR
        // ==========================================

        pictogramas[posicion].nombre =
            nuevoNombre;


        pictogramas[posicion].texto_voz =
            nuevaPalabra;


        pictogramas[posicion].imagen =
            nuevaImagen;


        // ==========================================
        // GUARDAR EN LOCALSTORAGE
        // ==========================================

        localStorage.setItem(
            "pictogramasPersonalizados",
            JSON.stringify(pictogramas)
        );


        alert(
            "✅ Cambios guardados correctamente."
        );


        history.back();


    } catch (error) {

        console.error(
            "Error al guardar:",
            error
        );

        alert(
            "No se pudieron guardar los cambios."
        );

    }

};


// ==========================================
// INICIAR
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    cargarPictograma
);
