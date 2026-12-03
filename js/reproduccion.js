const mensajeFinal =
    document.getElementById("mensaje-final");

const contenedorPictogramas =
    document.getElementById("pictogramas-finales");


// ========================================
// CARGAR MENSAJE SELECCIONADO
// ========================================

const seleccionados = JSON.parse(
    localStorage.getItem("mensajeSeleccionado") || "[]"
);

let texto = "";


// ========================================
// MOSTRAR MENSAJE
// ========================================

if (seleccionados.length > 0) {

    texto = seleccionados.map(function(pictograma) {

    return pictograma.texto_voz ||
           pictograma.palabra ||
           pictograma.nombre;

}).join(" ");


    mensajeFinal.textContent = texto;


    // ========================================
    // MOSTRAR PICTOGRAMAS
    // ========================================

    contenedorPictogramas.innerHTML = "";

    seleccionados.forEach(function(pictograma) {

        const tarjeta =
            document.createElement("div");

        tarjeta.classList.add(
            "pictograma-final"
        );


        tarjeta.innerHTML = `
            <img
                src="imagenes/${pictograma.imagen}"
                alt="${pictograma.nombre}"
            >

            <span>
                ${pictograma.nombre}
            </span>
        `;


        contenedorPictogramas.appendChild(
            tarjeta
        );

    });


} else {

    mensajeFinal.textContent =
        "No hay ningún mensaje seleccionado.";

}


// ========================================
// REPRODUCIR MENSAJE
// ========================================

function reproducirMensaje() {

    if (!texto) {
        alert("No hay ningún mensaje para reproducir.");
        return;
    }

    // Detener cualquier reproducción anterior
    window.speechSynthesis.cancel();

    // Comprobar qué texto se va a reproducir
    console.log("TEXTO PARA LA VOZ:", texto);

    const voz = new SpeechSynthesisUtterance();

    voz.text = texto;
    voz.lang = "es-AR";
    voz.rate = 0.85;
    voz.volume = 1;
    voz.pitch = 1;

    // Reproducir
    window.speechSynthesis.speak(voz);
}


// ========================================
// GUARDAR FRASE
// ========================================

function guardarFrase() {

    if (seleccionados.length === 0) {

        alert(
            "No hay ningún mensaje para guardar."
        );

        return;
    }


    // Obtener frases guardadas

    let frasesGuardadas = JSON.parse(
        localStorage.getItem("frasesGuardadas") || "[]"
    );


    // ========================================
    // CREAR NUEVA FRASE
    // ========================================

    const nuevaFrase = {

        id_frase:
            Date.now(),

        id_usuario:
            1,

        texto:
            texto,

        pictogramas:
            seleccionados,

        fecha:
            new Date().toLocaleString(
                "es-AR"
            )

    };


    // ========================================
    // AGREGAR FRASE
    // ========================================

    frasesGuardadas.push(
        nuevaFrase
    );


    // ========================================
    // GUARDAR EN LOCALSTORAGE
    // ========================================

    localStorage.setItem(
        "frasesGuardadas",
        JSON.stringify(
            frasesGuardadas
        )
    );


    console.log(
        "Frase guardada correctamente:",
        nuevaFrase
    );


    alert(
        "Frase guardada correctamente."
    );
}
