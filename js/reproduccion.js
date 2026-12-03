const mensajeFinal = document.getElementById("mensaje-final");

const contenedorPictogramas =
    document.getElementById("pictogramas-finales");


const seleccionados = JSON.parse(
    localStorage.getItem("mensajeSeleccionado") || "[]"
);


let texto = "";


/* =====================================================
   MOSTRAR MENSAJE
   ===================================================== */

if (seleccionados.length > 0) {

    /* Crear el texto */

    texto = seleccionados.map(function(pictograma) {

        if (pictograma.palabra) {
            return pictograma.palabra;
        }

        return pictograma.nombre;

    }).join(" ");


    mensajeFinal.textContent = texto;


    /* Mostrar pictogramas */

    seleccionados.forEach(function(pictograma) {

        const tarjeta = document.createElement("div");

        tarjeta.classList.add("pictograma-final");


        tarjeta.innerHTML = `
            <img src="imagenes/${pictograma.imagen}">
            <span>${pictograma.nombre}</span>
        `;


        contenedorPictogramas.appendChild(tarjeta);

    });

} else {

    mensajeFinal.textContent =
        "No hay ningún mensaje seleccionado.";

}


/* =====================================================
   REPRODUCIR MENSAJE
   ===================================================== */

function reproducirMensaje() {

    if (!texto) {

        alert("No hay ningún mensaje para reproducir.");

        return;
    }


    window.speechSynthesis.cancel();


    const voz =
        new SpeechSynthesisUtterance(texto);


    voz.lang = "es-AR";

    voz.rate = 0.85;

    voz.volume = 1;

    voz.pitch = 1;


    window.speechSynthesis.speak(voz);
}


/* =====================================================
   GUARDAR FRASE
   ===================================================== */

function guardarFrase() {

    if (seleccionados.length === 0) {

        alert("No hay ningún mensaje para guardar.");

        return;
    }


    const datos = {

        id_usuario: 1,

        texto: texto,

        pictogramas: seleccionados

    };


    console.log(
        "Datos que se van a guardar:",
        datos
    );


    fetch("php/guardar_frase.php", {

        method: "POST",

        headers: {

            "Content-Type":
                "application/json"

        },

        body: JSON.stringify(datos)

    })


    .then(respuesta => respuesta.json())


    .then(resultado => {

        console.log(
            "Respuesta del servidor:",
            resultado
        );


        if (resultado.ok) {

            alert(
                "Frase guardada correctamente."
            );

        } else {

            alert(
                "Error: " +
                resultado.mensaje
            );

        }

    })


    .catch(error => {

        console.error(error);

        alert(
            "No se pudo guardar la frase."
        );

    });

}