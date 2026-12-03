```javascript
const contenedor = document.getElementById("contenedor-historial");


// ==========================================
// CARGAR HISTORIAL
// ==========================================

function cargarHistorial() {

    try {

        const datosGuardados =
            localStorage.getItem("frasesGuardadas");

        console.log("Datos del historial:", datosGuardados);

        let historial = [];

        if (datosGuardados) {
            historial = JSON.parse(datosGuardados);
        }

        // Verificar que sea realmente una lista
        if (!Array.isArray(historial)) {
            historial = [];
        }

        console.log("Frases encontradas:", historial);

        // Si no hay frases
        if (historial.length === 0) {

            contenedor.innerHTML = `
                <p class="historial-vacio">
                    Todavía no hay frases guardadas.
                </p>
            `;

            return;
        }


        // Mostrar las más nuevas primero
        historial = [...historial].reverse();

        contenedor.innerHTML = "";


        // ==========================================
        // CREAR CADA FRASE
        // ==========================================

        historial.forEach(function(frase) {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("tarjeta-historial");


            // Compatibilidad con las dos versiones
            const fecha =
                frase.fecha ||
                frase.fecha_hora ||
                "Fecha no disponible";


            tarjeta.innerHTML = `

                <div class="texto-historial">

                    <strong>
                        ${escaparTexto(frase.texto)}
                    </strong>

                    <span>
                        ${escaparTexto(fecha)}
                    </span>

                </div>


                <div class="acciones-historial">

                    <button
                        class="boton-reproducir"
                        title="Reproducir frase">
                        🔊
                    </button>


                    <button
                        class="boton-borrar-historial"
                        title="Borrar frase">
                        🗑️
                    </button>

                </div>

            `;


            // ==========================================
            // BOTÓN REPRODUCIR
            // ==========================================

            const botonReproducir =
                tarjeta.querySelector(".boton-reproducir");


            botonReproducir.onclick = function() {

                reproducirFrase(frase.texto);

            };


            // ==========================================
            // BOTÓN BORRAR
            // ==========================================

            const botonBorrar =
                tarjeta.querySelector(".boton-borrar-historial");


            botonBorrar.onclick = function() {

                borrarFrase(frase.id_frase);

            };


            contenedor.appendChild(tarjeta);

        });


    } catch (error) {

        console.error(
            "Error al cargar el historial:",
            error
        );


        contenedor.innerHTML = `

            <p class="historial-vacio">
                No se pudo cargar el historial.
            </p>

        `;

    }

}



// ==========================================
// BORRAR UNA FRASE
// ==========================================

function borrarFrase(idFrase) {

    const confirmar = confirm(
        "¿Querés borrar esta frase del historial?"
    );


    if (!confirmar) {
        return;
    }


    try {

        let historial = JSON.parse(
            localStorage.getItem("frasesGuardadas") || "[]"
        );


        historial = historial.filter(function(frase) {

            return String(frase.id_frase) !==
                   String(idFrase);

        });


        localStorage.setItem(
            "frasesGuardadas",
            JSON.stringify(historial)
        );


        // Volver a cargar la pantalla
        cargarHistorial();


    } catch (error) {

        console.error(
            "Error al borrar la frase:",
            error
        );

        alert(
            "No se pudo borrar la frase."
        );

    }

}



// ==========================================
// REPRODUCIR FRASE
// ==========================================

function reproducirFrase(texto) {

    if (!texto) {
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



// ==========================================
// PROTEGER EL TEXTO
// ==========================================

function escaparTexto(texto) {

    if (texto === undefined || texto === null) {
        return "";
    }


    const elemento =
        document.createElement("div");


    elemento.textContent = texto;


    return elemento.innerHTML;

}



// ==========================================
// INICIAR
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    cargarHistorial
);
```
