```javascript
const contenedor = document.getElementById("contenedor-historial");

function cargarHistorial() {

    try {

        // Obtener las frases guardadas en localStorage
        const historial = JSON.parse(
            localStorage.getItem("frasesGuardadas") || "[]"
        );

        console.log("Historial recibido:", historial);

        // Si no hay frases
        if (historial.length === 0) {

            contenedor.innerHTML = `
                <p class="historial-vacio">
                    Todavía no hay frases guardadas.
                </p>
            `;

            return;
        }

        // Mostrar las frases más recientes primero
        historial.reverse();

        contenedor.innerHTML = "";

        historial.forEach(function(frase) {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("tarjeta-historial");

            tarjeta.innerHTML = `
                <div class="texto-historial">
                    <strong>${frase.texto}</strong>
                    <span>${frase.fecha}</span>
                </div>

                <button class="boton-reproducir">
                    🔊
                </button>
            `;

            // Botón para reproducir la frase
            const botonReproducir =
                tarjeta.querySelector(".boton-reproducir");

            botonReproducir.onclick = function() {
                reproducirFrase(frase.texto);
            };

            contenedor.appendChild(tarjeta);

        });

    } catch (error) {

        console.error("Error al cargar el historial:", error);

        contenedor.innerHTML = `
            <p>
                No se pudo cargar el historial.
            </p>
        `;
    }
}


// Reproducir una frase mediante voz
function reproducirFrase(texto) {

    if (!texto) {
        return;
    }

    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(texto);

    voz.lang = "es-AR";
    voz.rate = 0.85;
    voz.volume = 1;
    voz.pitch = 1;

    window.speechSynthesis.speak(voz);
}


// Cargar el historial cuando se abre la página
document.addEventListener(
    "DOMContentLoaded",
    cargarHistorial
);
```
