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

let pictogramaOriginal = null;


// ========================================
// CARGAR PICTOGRAMA
// ========================================

async function cargarPictograma() {

    try {

        const respuesta =
            await fetch(
                "datos/pictogramas.json"
            );

        if (!respuesta.ok) {
            throw new Error(
                "No se pudo cargar pictogramas.json"
            );
        }

        const pictogramas =
            await respuesta.json();

        pictogramaOriginal =
            pictogramas.find(
                function(pictograma) {
                    return String(
                        pictograma.id_pictograma
                    ) === String(id);
                }
            );

        if (!pictogramaOriginal) {

            alert(
                "No se encontró el pictograma."
            );

            return;
        }


        // ========================================
        // BUSCAR SI YA FUE PERSONALIZADO
        // ========================================

        const personalizados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );

        if (personalizados) {

            const listaPersonalizada =
                JSON.parse(personalizados);

            const personalizado =
                listaPersonalizada.find(
                    function(pictograma) {
                        return String(
                            pictograma.id_pictograma
                        ) === String(id);
                    }
                );

            if (personalizado) {
                pictogramaOriginal =
                    personalizado;
            }
        }


        // ========================================
        // MOSTRAR DATOS
        // ========================================

        nombre.value =
            pictogramaOriginal.nombre;

        palabra.value =
            pictogramaOriginal.texto_voz;

        imagen.value =
            pictogramaOriginal.imagen;

        mostrarImagen();


    } catch (error) {

        console.error(
            "ERROR:",
            error
        );

        alert(
            "No se pudo cargar el pictograma."
        );
    }
}


// ========================================
// VISTA PREVIA
// ========================================

function mostrarImagen() {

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


imagen.addEventListener(
    "input",
    function() {
        mostrarImagen();
    }
);


// ========================================
// GUARDAR CAMBIOS
// ========================================

document.getElementById(
    "guardar"
).addEventListener(
    "click",
    async function() {

        if (!pictogramaOriginal) {

            alert(
                "No se pudo identificar el pictograma."
            );

            return;
        }


        // ========================================
        // CARGAR EL JSON ORIGINAL COMPLETO
        // ========================================

        try {

            const respuesta =
                await fetch(
                    "datos/pictogramas.json"
                );

            const pictogramas =
                await respuesta.json();


            // ========================================
            // BUSCAR SI YA EXISTÍAN CAMBIOS
            // ========================================

            const personalizadosGuardados =
                localStorage.getItem(
                    "pictogramasPersonalizados"
                );

            let pictogramasFinales =
                pictogramas;


            if (personalizadosGuardados) {

                try {

                    pictogramasFinales =
                        JSON.parse(
                            personalizadosGuardados
                        );

                } catch (error) {

                    pictogramasFinales =
                        pictogramas;
                }
            }


            // ========================================
            // ASEGURAR QUE ESTÉN TODOS
            // ========================================

            if (
                !Array.isArray(
                    pictogramasFinales
                ) ||
                pictogramasFinales.length === 0
            ) {

                pictogramasFinales =
                    pictogramas;
            }


            // ========================================
            // REEMPLAZAR EL PICTOGRAMA EDITADO
            // ========================================

            const indice =
                pictogramasFinales.findIndex(
                    function(pictograma) {

                        return String(
                            pictograma.id_pictograma
                        ) === String(id);

                    }
                );


            const pictogramaModificado = {

                id_pictograma:
                    pictogramaOriginal.id_pictograma,

                id_categoria:
                    pictogramaOriginal.id_categoria,

                nombre:
                    nombre.value.trim(),

                imagen:
                    imagen.value.trim(),

                texto_voz:
                    palabra.value.trim()

            };


            if (indice !== -1) {

                pictogramasFinales[indice] =
                    pictogramaModificado;

            } else {

                pictogramasFinales.push(
                    pictogramaModificado
                );
            }


            // ========================================
            // GUARDAR
            // ========================================

            localStorage.setItem(
                "pictogramasPersonalizados",
                JSON.stringify(
                    pictogramasFinales
                )
            );


            alert(
                "Los cambios se guardaron correctamente."
            );


            // Volver a la lista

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


// ========================================
// INICIAR
// ========================================

cargarPictograma();
