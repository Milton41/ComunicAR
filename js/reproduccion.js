const mensajeFinal = document.getElementById("mensaje-final");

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

        if (pictograma.palabra) {
            return pictograma.palabra;
        }

        return pictograma.nombre;

    }).join(" ");


    mensajeFinal.textContent = texto;


    // Mostrar pictogramas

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

        alert(
            "No hay ningún mensaje para reproducir."
        );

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


// ========================================
// GUARDAR FRASE
// ========================================

function guardarFrase() {

    if (seleccionados.length === 0) {

        alert("No hay ningún mensaje para guardar.");
        return;
    }

    // Obtener las frases guardadas actualmente
    let frasesGuardadas = JSON.parse(
        localStorage.getItem("frasesGuardadas") || "[]"
    );

    // Crear la nueva frase
    const nuevaFrase = {

        id_frase: Date.now(),

        id_usuario: 1,

        texto: texto,

        pictogramas: seleccionados,

        fecha: new Date().toLocaleString("es-AR")
    };

    // Agregar la nueva frase
    frasesGuardadas.push(nuevaFrase);

    // Guardar nuevamente en el navegador
    localStorage.setItem(
        "frasesGuardadas",
        JSON.stringify(frasesGuardadas)
    );

    console.log(
        "Frase guardada correctamente:",
        nuevaFrase
    );

    alert("Frase guardada correctamente.");
}


    // ========================================
    // OBTENER HISTORIAL ACTUAL
    // ========================================

    let frasesGuardadas =
        JSON.parse(
            localStorage.getItem(
                "frasesGuardadas"
            ) || "[]"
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
    // GUARDAR EN EL NAVEGADOR
    // ========================================

    localStorage.setItem(
        "frasesGuardadas",
        JSON.stringify(
            frasesGuardadas
        )
    );


    console.log(
        "Frase guardada:",
        nuevaFrase
    );


    alert(
        "Frase guardada correctamente."
    );

}
