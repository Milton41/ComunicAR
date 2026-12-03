const contenedor = document.getElementById("contenedor-historial");

fetch("php/historial.php")
    .then(respuesta => respuesta.json())
    .then(historial => {

        if (historial.length === 0) {
            contenedor.innerHTML = `
                <p class="historial-vacio">
                    Todavía no hay frases guardadas.
                </p>
            `;
            return;
        }

        historial.forEach(frase => {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("tarjeta-historial");

            tarjeta.innerHTML = `
                <div class="texto-historial">
                    <strong>${frase.texto}</strong>
                    <span>${frase.fecha_hora}</span>
                </div>

                <button class="boton-reproducir"
                    onclick="reproducirFrase('${frase.texto.replace(/'/g, "\\'")}')">
                    🔊
                </button>
            `;

            contenedor.appendChild(tarjeta);
        });

    })
    .catch(error => {

        console.error("Error:", error);

        contenedor.innerHTML = `
            <p>
                No se pudo cargar el historial.
            </p>
        `;
    });


function reproducirFrase(texto) {

    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(texto);

    voz.lang = "es-AR";
    voz.rate = 0.85;
    voz.volume = 1;
    voz.pitch = 1;

    window.speechSynthesis.speak(voz);
}