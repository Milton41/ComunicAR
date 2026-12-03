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


fetch(
    "php/pictograma.php?id="
    + id
)

    .then(function(respuesta) {

        return respuesta.json();

    })

    .then(function(pictograma) {

        console.log(
            "Pictograma recibido:",
            pictograma
        );


        if (!pictograma.id_pictograma) {

            alert(
                "No se encontró el pictograma."
            );

            return;
        }


        nombre.value =
            pictograma.nombre;


        palabra.value =
            pictograma.palabra ||
            pictograma.nombre;


        imagen.value =
            pictograma.imagen;


        vista.innerHTML = `

            <img
                src="imagenes/${pictograma.imagen}">

        `;

    })

    .catch(function(error) {

        console.error(error);

        alert(
            "No se pudo cargar el pictograma."
        );

    });
    document.getElementById("guardar").onclick =
    function() {

        const datos = {

            id_pictograma: id,

            nombre: nombre.value,

            palabra: palabra.value,

            imagen: imagen.value

        };


        if (
            datos.nombre.trim() === "" ||
            datos.palabra.trim() === "" ||
            datos.imagen.trim() === ""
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


        fetch(
            "php/actualizar_pictograma.php",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(datos)
            }
        )

        .then(function(respuesta) {

            return respuesta.json();

        })

        .then(function(resultado) {

            console.log(
                "Respuesta:",
                resultado
            );


            if (resultado.ok) {

                alert(
                    "✅ " +
                    resultado.mensaje
                );

                history.back();

            } else {

                alert(
                    "❌ " +
                    resultado.mensaje
                );

            }

        })

        .catch(function(error) {

            console.error(error);

            alert(
                "No se pudieron guardar los cambios."
            );

        });

    };