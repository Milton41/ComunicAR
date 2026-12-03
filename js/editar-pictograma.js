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
// VERIFICAR ID
// ==========================================

if (!id) {

    alert(
        "No se recibió el ID del pictograma."
    );

}


// ==========================================
// CARGAR PICTOGRAMAS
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


        console.log(
            "Pictogramas:",
            pictogramas
        );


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
// GUARDAR
// ==========================================

document.getElementById(
    "guardar"
).addEventListener(
    "click",
    function() {

        alert(
            "La carga funciona correctamente. La función de guardar la agregamos en el siguiente paso."
        );

    }
);

