const contenedor =
    document.getElementById(
        "contenedor-pictogramas"
    );

const mensaje =
    document.getElementById(
        "mensaje-seleccionado"
    );

const parametros =
    new URLSearchParams(
        window.location.search
    );

const categoria =
    parametros.get("categoria");


let pictogramas = [];


let seleccionados =
    JSON.parse(
        localStorage.getItem(
            "mensajeSeleccionado"
        ) || "[]"
    );


let paginaActual = 0;


const pictogramasPorPagina = 4;


// ========================================
// VARIABLES DEL BARRIDO
// ========================================

let barridoActivo = false;

let barridoPausado = false;

let indiceBarrido = 0;

let intervaloBarrido = null;


// ========================================
// ELEMENTOS DE CONTROL
// ========================================

const botonBarrido =
    document.getElementById(
        "boton-barrido"
    );


const botonPausarBarrido =
    document.getElementById(
        "boton-pausar-barrido"
    );


const velocidadBarrido =
    document.getElementById(
        "velocidad-barrido"
    );


const botonAnterior =
    document.getElementById(
        "anterior"
    );


const botonSiguiente =
    document.getElementById(
        "siguiente"
    );


const botonBorrar =
    document.getElementById(
        "borrar"
    );

botonBorrar.onclick = function() {
    borrarUltimo();
};

const botonContinuar =
    document.getElementById(
        "continuar"
    );


// ========================================
// CARGAR PICTOGRAMAS
// ========================================

async function cargarPictogramas() {

    try {

        console.log(
            "Cargando pictogramas..."
        );

        let todosLosPictogramas;

        const personalizados =
            localStorage.getItem(
                "pictogramasPersonalizados"
            );

        if (personalizados) {

            console.log(
                "Usando pictogramas personalizados"
            );

            todosLosPictogramas =
                JSON.parse(personalizados);

        } else {

            console.log(
                "No hay personalizados. Usando JSON original."
            );

            const respuesta =
                await fetch(
                    "datos/pictogramas.json"
                );

            if (!respuesta.ok) {

                throw new Error(
                    "No se pudo cargar pictogramas.json"
                );
            }

            todosLosPictogramas =
                await respuesta.json();
        }

        console.log(
            "Todos los pictogramas:",
            todosLosPictogramas
        );

        // ========================================
        // FILTRAR POR CATEGORÍA
        // ========================================

        pictogramas =
            todosLosPictogramas.filter(
                function(pictograma) {

                    return String(
                        pictograma.id_categoria
                    ) === String(
                        categoria
                    );

                }
            );


        console.log(
            "Pictogramas de la categoría:",
            pictogramas
        );


        // ========================================
        // COMPROBAR
        // ========================================

        if (
            pictogramas.length === 0
        ) {

            contenedor.innerHTML =
                "<p>No hay pictogramas en esta categoría.</p>";

            return;

        }


        // ========================================
        // MOSTRAR
        // ========================================

        mostrarPictogramas();

        actualizarMensaje();

    }

    catch (error) {

        console.error(
            "Error al cargar pictogramas:",
            error
        );


        contenedor.innerHTML =
            "<p>No se pudieron cargar los pictogramas.</p>";

    }

}


// ========================================
// MOSTRAR PICTOGRAMAS
// ========================================

function mostrarPictogramas() {

    contenedor.innerHTML = "";


    const inicio =
        paginaActual *
        pictogramasPorPagina;


    const fin =
        inicio +
        pictogramasPorPagina;


    const pagina =
        pictogramas.slice(
            inicio,
            fin
        );


    // ========================================
    // CREAR PICTOGRAMAS
    // ========================================

    pagina.forEach(
        function(pictograma) {

            const tarjeta =
                document.createElement(
                    "button"
                );


            tarjeta.classList.add(
                "tarjeta",
                "tarjeta-pictograma"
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


            tarjeta.onclick =
                function() {

                    if (
                        barridoActivo
                    ) {

                        return;

                    }


                    seleccionarPictograma(
                        pictograma
                    );

                };


            contenedor.appendChild(
                tarjeta
            );

        }
    );


    // ========================================
    // ACTUALIZAR NÚMERO DE PÁGINA
    // ========================================

    const numeroPagina =
        document.getElementById(
            "numero-pagina"
        );


    if (numeroPagina) {

        const totalPaginas =
            Math.ceil(
                pictogramas.length /
                pictogramasPorPagina
            );


        numeroPagina.textContent =
            "Página " +
            (paginaActual + 1) +
            " de " +
            totalPaginas;

    }


    // ========================================
    // ESTADO DE ANTERIOR
    // ========================================

    if (botonAnterior) {

        botonAnterior.disabled =
            paginaActual === 0;

    }


    // ========================================
    // ESTADO DE SIGUIENTE
    // ========================================

    if (botonSiguiente) {

        botonSiguiente.disabled =
            fin >= pictogramas.length;

    }


    // ========================================
    // REINICIAR BARRIDO
    // ========================================

    if (barridoActivo) {

        indiceBarrido = 0;

        marcarElementoBarrido();

    }

}


// ========================================
// CAMBIAR DE PÁGINA
// ========================================

function cambiarPagina(
    direccion
) {

    const totalPaginas =
        Math.ceil(
            pictogramas.length /
            pictogramasPorPagina
        );


    const nuevaPagina =
        paginaActual +
        direccion;


    // No permitir salir de los límites

    if (
        nuevaPagina < 0 ||
        nuevaPagina >= totalPaginas
    ) {

        return;

    }


    paginaActual =
        nuevaPagina;


    // Reiniciar posición del barrido

    indiceBarrido = 0;


    mostrarPictogramas();

}


// ========================================
// BOTÓN ANTERIOR
// ========================================

if (botonAnterior) {

    botonAnterior.onclick =
        function() {

            cambiarPagina(-1);

        };

}


// ========================================
// BOTÓN SIGUIENTE
// ========================================

if (botonSiguiente) {

    botonSiguiente.onclick =
        function() {

            cambiarPagina(1);

        };

}


// ========================================
// SELECCIONAR PICTOGRAMA
// ========================================

function seleccionarPictograma(
    pictograma
) {

    seleccionados.push(
        pictograma
    );


    localStorage.setItem(
        "mensajeSeleccionado",
        JSON.stringify(
            seleccionados
        )
    );


    actualizarMensaje();

}


// ========================================
// ACTUALIZAR MENSAJE
// ========================================

function actualizarMensaje() {

    if (
        !mensaje
    ) {

        return;

    }


    if (
        seleccionados.length === 0
    ) {

        mensaje.textContent =
            "Todavía no seleccionaste ningún pictograma.";

        return;

    }


    mensaje.textContent =
        seleccionados.map(
            function(pictograma) {

                if (
                    pictograma.palabra
                ) {

                    return pictograma.palabra;

                }


                return pictograma.nombre;

            }
        ).join(" ");

}


// ========================================
// BORRAR ÚLTIMO
// ========================================

if (botonBorrar) {

    botonBorrar.onclick =
        function() {

            if (
                barridoActivo
            ) {

                return;

            }


            borrarUltimo();

        };

}


function borrarUltimo() {

    if (
        seleccionados.length === 0
    ) {

        return;

    }


    seleccionados.pop();


    localStorage.setItem(
        "mensajeSeleccionado",
        JSON.stringify(
            seleccionados
        )
    );


    actualizarMensaje();

}


// ========================================
// CONTINUAR
// ========================================

if (botonContinuar) {

    botonContinuar.onclick =
        function() {

            if (
                barridoActivo
            ) {

                return;

            }


            if (
                seleccionados.length === 0
            ) {

                alert(
                    "Seleccioná al menos un pictograma."
                );

                return;

            }


            localStorage.setItem(
                "mensajeSeleccionado",
                JSON.stringify(
                    seleccionados
                )
            );


            window.location.href =
                "reproduccion.html";

        };

}


// ========================================
// BARRIDO
// ========================================

function obtenerElementosBarrido() {

    const elementos = [];


    // ----------------------------------------
    // PICTOGRAMAS
    // ----------------------------------------

    const tarjetas =
        document.querySelectorAll(
            ".tarjeta-pictograma"
        );


    tarjetas.forEach(
        function(tarjeta) {

            elementos.push(
                tarjeta
            );

        }
    );


    // ----------------------------------------
    // ANTERIOR
    // ----------------------------------------

    if (
        botonAnterior &&
        !botonAnterior.disabled
    ) {

        elementos.push(
            botonAnterior
        );

    }


    // ----------------------------------------
    // SIGUIENTE
    // ----------------------------------------

    if (
        botonSiguiente &&
        !botonSiguiente.disabled
    ) {

        elementos.push(
            botonSiguiente
        );

    }


    // ----------------------------------------
    // BORRAR
    // ----------------------------------------

    if (botonBorrar) {

        elementos.push(
            botonBorrar
        );

    }


    // ----------------------------------------
    // CONTINUAR
    // ----------------------------------------

    if (botonContinuar) {

        elementos.push(
            botonContinuar
        );

    }


    return elementos;

}


// ========================================
// MARCAR ELEMENTO
// ========================================

function marcarElementoBarrido() {

    const elementos =
        obtenerElementosBarrido();


    if (
        elementos.length === 0
    ) {

        return;

    }


    // Evitar índice fuera de rango

    if (
        indiceBarrido >=
        elementos.length
    ) {

        indiceBarrido = 0;

    }


    // Quitar marca anterior

    elementos.forEach(
        function(elemento) {

            elemento.classList.remove(
                "elemento-barrido"
            );

        }
    );


    // Marcar actual

    elementos[
        indiceBarrido
    ].classList.add(
        "elemento-barrido"
    );

}


// ========================================
// AVANZAR BARRIDO
// ========================================

function avanzarBarrido() {

    const elementos =
        obtenerElementosBarrido();


    if (
        elementos.length === 0
    ) {

        return;

    }


    indiceBarrido++;


    if (
        indiceBarrido >=
        elementos.length
    ) {

        indiceBarrido = 0;

    }


    marcarElementoBarrido();

}


// ========================================
// ACTIVAR BARRIDO
// ========================================

function iniciarBarrido() {

    if (
        barridoActivo
    ) {

        return;

    }


    barridoActivo = true;

    barridoPausado = false;

    indiceBarrido = 0;


    if (botonBarrido) {

        botonBarrido.textContent =
            "⏹️ DETENER BARRIDO";

    }


    if (botonPausarBarrido) {

        botonPausarBarrido.disabled =
            false;

        botonPausarBarrido.textContent =
            "⏸️ PAUSAR";

    }


    marcarElementoBarrido();


    iniciarTemporizadorBarrido();

}


// ========================================
// DETENER BARRIDO
// ========================================

function detenerBarrido() {

    barridoActivo = false;

    barridoPausado = false;


    if (intervaloBarrido) {

        clearInterval(
            intervaloBarrido
        );

        intervaloBarrido = null;

    }


    document
        .querySelectorAll(
            ".elemento-barrido"
        )
        .forEach(
            function(elemento) {

                elemento.classList.remove(
                    "elemento-barrido"
                );

            }
        );


    if (botonBarrido) {

        botonBarrido.textContent =
            "▶️ INICIAR BARRIDO";

    }


    if (botonPausarBarrido) {

        botonPausarBarrido.disabled =
            true;

        botonPausarBarrido.textContent =
            "⏸️ PAUSAR";

    }

}


// ========================================
// TEMPORIZADOR
// ========================================

function iniciarTemporizadorBarrido() {

    if (
        intervaloBarrido
    ) {

        clearInterval(
            intervaloBarrido
        );

    }


    let segundos = 1;


    if (
        velocidadBarrido
    ) {

        segundos =
            parseFloat(
                velocidadBarrido.value
            ) || 1;

    }


    intervaloBarrido =
        setInterval(
            function() {

                if (
                    barridoActivo &&
                    !barridoPausado
                ) {

                    avanzarBarrido();

                }

            },
            segundos * 1000
        );

}


// ========================================
// BOTÓN DE BARRIDO
// ========================================

if (botonBarrido) {

    botonBarrido.onclick =
        function() {

            if (
                barridoActivo
            ) {

                detenerBarrido();

            } else {

                iniciarBarrido();

            }

        };

}


// ========================================
// PAUSAR BARRIDO
// ========================================

if (botonPausarBarrido) {

    botonPausarBarrido.onclick =
        function() {

            if (
                !barridoActivo
            ) {

                return;

            }


            barridoPausado =
                !barridoPausado;


            if (
                barridoPausado
            ) {

                botonPausarBarrido.textContent =
                    "▶️ CONTINUAR";

            } else {

                botonPausarBarrido.textContent =
                    "⏸️ PAUSAR";

            }

        };

}


// ========================================
// CAMBIO DE VELOCIDAD
// ========================================

if (velocidadBarrido) {

    velocidadBarrido.onchange =
        function() {

            if (
                barridoActivo
            ) {

                iniciarTemporizadorBarrido();

            }

        };

}


// ========================================
// CLIC IZQUIERDO
// PULSADOR 1
// ========================================

document.addEventListener(
    "click",
    function(evento) {

        if (
            !barridoActivo ||
            barridoPausado
        ) {

            return;

        }


        const elementos =
            obtenerElementosBarrido();


        const elementoActual =
            elementos[
                indiceBarrido
            ];


        if (
            !elementoActual
        ) {

            return;

        }


        // Evitar que un clic
        // seleccione otra cosa

        evento.preventDefault();


        evento.stopPropagation();


        // ----------------------------------------
        // PICTOGRAMA
        // ----------------------------------------

        if (
            elementoActual.classList.contains(
                "tarjeta-pictograma"
            )
        ) {

            const indice =
                Array.from(
                    document.querySelectorAll(
                        ".tarjeta-pictograma"
                    )
                ).indexOf(
                    elementoActual
                );


            const inicio =
                paginaActual *
                pictogramasPorPagina;


            const pictograma =
                pictogramas[
                    inicio + indice
                ];


            if (
                pictograma
            ) {

                seleccionarPictograma(
                    pictograma
                );

            }


            return;

        }


        // ----------------------------------------
        // ANTERIOR
        // ----------------------------------------

        if (
            elementoActual ===
            botonAnterior
        ) {

            cambiarPagina(-1);

            return;

        }


        // ----------------------------------------
        // SIGUIENTE
        // ----------------------------------------

        if (
            elementoActual ===
            botonSiguiente
        ) {

            cambiarPagina(1);

            return;

        }


        // ----------------------------------------
        // BORRAR
        // ----------------------------------------

        if (
            elementoActual ===
            botonBorrar
        ) {

            borrarUltimo();

            return;

        }


        // ----------------------------------------
        // CONTINUAR
        // ----------------------------------------

        if (
            elementoActual ===
            botonContinuar
        ) {

            if (
                seleccionados.length === 0
            ) {

                alert(
                    "Seleccioná al menos un pictograma."
                );

                return;

            }


            localStorage.setItem(
                "mensajeSeleccionado",
                JSON.stringify(
                    seleccionados
                )
            );


            window.location.href =
                "reproduccion.html";

        }

    },
    true
);


// ========================================
// CLIC DERECHO
// PULSADOR 2
// ========================================

document.addEventListener(
    "contextmenu",
    function(evento) {

        if (
            !barridoActivo ||
            barridoPausado
        ) {

            return;

        }


        evento.preventDefault();

        evento.stopPropagation();


        avanzarBarrido();

    },
    true
);


// ========================================
// INICIAR CARGA
// ========================================

cargarPictogramas();
