const contenedor =
    document.getElementById("contenedor-pictogramas");

const mensaje =
    document.getElementById("mensaje-seleccionado");

const parametros =
    new URLSearchParams(window.location.search);

const categoria =
    parametros.get("categoria");

let pictogramas = [];

let seleccionados = JSON.parse(
    localStorage.getItem("mensajeSeleccionado") || "[]"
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


// Elementos de control

const botonBarrido =
    document.getElementById("boton-barrido");

const botonPausarBarrido =
    document.getElementById(
        "boton-pausar-barrido"
    );

const velocidadBarrido =
    document.getElementById(
        "velocidad-barrido"
    );


// ========================================
// CARGAR PICTOGRAMAS DESDE JSON
// ========================================

async function cargarPictogramas() {

    try {

        console.log("Cargando pictogramas desde JSON...");

        const respuesta =
            await fetch("datos/pictogramas.json");

        if (!respuesta.ok) {

            throw new Error(
                "No se pudo cargar pictogramas.json"
            );

        }

        const todosLosPictogramas =
            await respuesta.json();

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
                    ) === String(categoria);

                }
            );


        console.log(
            "Pictogramas de la categoría:",
            pictogramas
        );


        // ========================================
        // COMPROBAR SI HAY PICTOGRAMAS
        // ========================================

        if (pictogramas.length === 0) {

            contenedor.innerHTML =
                "<p>No hay pictogramas en esta categoría.</p>";

            return;

        }


        // ========================================
        // MOSTRAR
        // ========================================

        mostrarPictogramas();

        actualizarMensaje();

    } catch (error) {

        console.error(
            "Error al cargar pictogramas:",
            error
        );

        contenedor.innerHTML =
            "<p>No se pudieron cargar los pictogramas.</p>";

    }

}


// Ejecutar la carga
cargarPictogramas();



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


    pagina.forEach(function(pictograma) {

        const tarjeta =
            document.createElement("button");

        tarjeta.classList.add(
            "tarjeta",
            "tarjeta-pictograma"
        );

        tarjeta.innerHTML = `
            <img src="imagenes/${pictograma.imagen}">
            <span>${pictograma.nombre}</span>
        `;


        tarjeta.onclick =
            function() {

                /*
                Si el barrido está activo,
                el clic físico no selecciona
                directamente la tarjeta.

                La selección la controla
                el sistema de pulsadores.
                */

                if (barridoActivo) {

                    return;

                }

                seleccionarPictograma(
                    pictograma
                );

            };


        contenedor.appendChild(
            tarjeta
        );

    });


    document.getElementById(
        "numero-pagina"
    ).textContent =
        "Página "
        + (paginaActual + 1);


    document.getElementById(
        "anterior"
    ).disabled =
        paginaActual === 0;


    document.getElementById(
        "siguiente"
    ).disabled =
        fin >= pictogramas.length;


    /*
    Si el barrido está funcionando,
    volvemos a marcar el elemento actual.
    */

    if (barridoActivo) {

        mostrarElementoBarrido();

    }

}


// ========================================
// CAMBIAR DE PÁGINA NORMALMENTE
// ========================================

function cambiarPagina(direccion) {

    paginaActual += direccion;

    mostrarPictogramas();

}


// ========================================
// AGREGAR PICTOGRAMA AL MENSAJE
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
// BORRAR MENSAJE
// ========================================

function limpiarMensaje() {

    seleccionados = [];

    localStorage.removeItem(
        "mensajeSeleccionado"
    );

    actualizarMensaje();

}


// ========================================
// MOSTRAR MENSAJE
// ========================================

function actualizarMensaje() {

    if (
        seleccionados.length === 0
    ) {

        mensaje.textContent =
            "Todavía no seleccionaste pictogramas.";

        return;

    }


    mensaje.textContent =
        seleccionados
            .map(function(p) {

                return p.nombre;

            })
            .join(" + ");

}


// ========================================
// CONTINUAR A REPRODUCCIÓN
// ========================================

document.getElementById(
    "continuar"
).onclick =
    function() {

        if (
            seleccionados.length === 0
        ) {

            alert(
                "Primero seleccioná un pictograma."
            );

            return;

        }


        localStorage.setItem(
            "mensajeSeleccionado",
            JSON.stringify(
                seleccionados
            )
        );


        location.href =
            "reproduccion.html";

    };


// ========================================
// OBTENER ELEMENTOS DEL BARRIDO
// ========================================

function obtenerElementosBarrido() {

    const elementos = [];


    // ----------------------------
    // PICTOGRAMAS
    // ----------------------------

    const tarjetas =
        document.querySelectorAll(
            ".tarjeta-pictograma"
        );


    tarjetas.forEach(function(tarjeta) {

        elementos.push({

            tipo: "pictograma",

            elemento: tarjeta

        });

    });


    // ----------------------------
    // ANTERIOR
    // ----------------------------

    const anterior =
        document.getElementById(
            "anterior"
        );


    if (
        anterior &&
        !anterior.disabled
    ) {

        elementos.push({

            tipo: "anterior",

            elemento: anterior

        });

    }


    // ----------------------------
    // SIGUIENTE
    // ----------------------------

    const siguiente =
        document.getElementById(
            "siguiente"
        );


    if (
        siguiente &&
        !siguiente.disabled
    ) {

        elementos.push({

            tipo: "siguiente",

            elemento: siguiente

        });

    }


    // ----------------------------
    // BORRAR
    // ----------------------------

    const borrar =
        document.querySelector(
            ".boton-borrar"
        );


    if (borrar) {

        elementos.push({

            tipo: "borrar",

            elemento: borrar

        });

    }


    // ----------------------------
    // CONTINUAR
    // ----------------------------

    const continuar =
        document.getElementById(
            "continuar"
        );


    if (continuar) {

        elementos.push({

            tipo: "continuar",

            elemento: continuar

        });

    }


    return elementos;

}


// ========================================
// QUITAR RESALTADO
// ========================================

function quitarSeleccionBarrido() {

    const elementos =
        document.querySelectorAll(
            ".elemento-barrido"
        );


    elementos.forEach(
        function(elemento) {

            elemento.classList.remove(
                "elemento-barrido"
            );

        }
    );

}


// ========================================
// MOSTRAR ELEMENTO ACTUAL
// ========================================

function mostrarElementoBarrido() {

    const elementos =
        obtenerElementosBarrido();


    if (
        elementos.length === 0
    ) {

        return;

    }


    // Evitar superar la cantidad de elementos

    if (
        indiceBarrido >=
        elementos.length
    ) {

        indiceBarrido = 0;

    }


    if (
        indiceBarrido < 0
    ) {

        indiceBarrido = 0;

    }


    quitarSeleccionBarrido();


    const elementoActual =
        elementos[
            indiceBarrido
        ];


    if (
        elementoActual
    ) {

        elementoActual.elemento.classList.add(
            "elemento-barrido"
        );

    }

}


// ========================================
// SIGUIENTE ELEMENTO
// ========================================

function siguienteElementoBarrido() {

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


    mostrarElementoBarrido();

}


// ========================================
// ACTIVAR BARRIDO
// ========================================

function iniciarBarrido() {

    const elementos =
        obtenerElementosBarrido();


    if (
        elementos.length === 0
    ) {

        alert(
            "No hay elementos para recorrer."
        );

        return;

    }


    barridoActivo = true;

    barridoPausado = false;

    indiceBarrido = 0;


    botonBarrido.textContent =
        "🟢 BARRIDO ACTIVADO";


    botonPausarBarrido.textContent =
        "⏸️ PAUSAR";


    mostrarElementoBarrido();


    iniciarTemporizador();

}


// ========================================
// TEMPORIZADOR
// ========================================

function iniciarTemporizador() {

    if (
        intervaloBarrido !== null
    ) {

        clearInterval(
            intervaloBarrido
        );

    }


    intervaloBarrido =
        setInterval(
            function() {

                if (
                    barridoActivo &&
                    !barridoPausado
                ) {

                    siguienteElementoBarrido();

                }

            },
            Number(
                velocidadBarrido.value
            )
        );

}


// ========================================
// DETENER BARRIDO
// ========================================

function detenerBarrido() {

    barridoActivo = false;

    barridoPausado = false;


    if (
        intervaloBarrido !== null
    ) {

        clearInterval(
            intervaloBarrido
        );

        intervaloBarrido = null;

    }


    quitarSeleccionBarrido();


    botonBarrido.textContent =
        "🔘 ACTIVAR BARRIDO";


    botonPausarBarrido.textContent =
        "⏸️ PAUSAR";

}


// ========================================
// PAUSAR / CONTINUAR
// ========================================

function pausarBarrido() {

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

}


// ========================================
// BOTÓN ACTIVAR BARRIDO
// ========================================

if (
    botonBarrido
) {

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
// BOTÓN PAUSAR
// ========================================

if (
    botonPausarBarrido
) {

    botonPausarBarrido.onclick =
        function() {

            pausarBarrido();

        };

}


// ========================================
// CAMBIAR VELOCIDAD
// ========================================

if (
    velocidadBarrido
) {

    velocidadBarrido.onchange =
        function() {

            if (
                barridoActivo
            ) {

                iniciarTemporizador();

            }

        };

}


// ========================================
// PULSADOR 1
// CLIC IZQUIERDO
// ========================================

document.addEventListener(
    "click",
    function(evento) {

        if (
            !barridoActivo
        ) {

            return;

        }


        const elementos =
            obtenerElementosBarrido();


        if (
            elementos.length === 0
        ) {

            return;

        }


        const elementoActual =
            elementos[
                indiceBarrido
            ];


        if (
            !elementoActual
        ) {

            return;

        }


        /*
        Evitamos que el clic del mouse
        ejecute acciones inesperadas.
        */

        evento.preventDefault();


        // ----------------------------
        // PICTOGRAMA
        // ----------------------------

        if (
            elementoActual.tipo ===
            "pictograma"
        ) {

            const tarjetas =
                document.querySelectorAll(
                    ".tarjeta-pictograma"
                );


            const posicion =
                Array.from(
                    tarjetas
                ).indexOf(
                    elementoActual.elemento
                );


            if (
                posicion !== -1
            ) {

                const posicionReal =
                    (
                        paginaActual *
                        pictogramasPorPagina
                    ) +
                    posicion;


                const pictograma =
                    pictogramas[
                        posicionReal
                    ];


                if (
                    pictograma
                ) {

                    seleccionarPictograma(
                        pictograma
                    );

                }

            }

        }


        // ----------------------------
        // ANTERIOR
        // ----------------------------

        else if (
            elementoActual.tipo ===
            "anterior"
        ) {

            cambiarPagina(-1);

        }


        // ----------------------------
        // SIGUIENTE
        // ----------------------------

        else if (
            elementoActual.tipo ===
            "siguiente"
        ) {

            cambiarPagina(1);

        }


        // ----------------------------
        // BORRAR
        // ----------------------------

        else if (
            elementoActual.tipo ===
            "borrar"
        ) {

            limpiarMensaje();

        }


        // ----------------------------
        // CONTINUAR
        // ----------------------------

        else if (
            elementoActual.tipo ===
            "continuar"
        ) {

            if (
                seleccionados.length === 0
            ) {

                alert(
                    "Primero seleccioná un pictograma."
                );

                return;

            }


            localStorage.setItem(
                "mensajeSeleccionado",
                JSON.stringify(
                    seleccionados
                )
            );


            location.href =
                "reproduccion.html";

        }

    }
);


// ========================================
// PULSADOR 2
// CLIC DERECHO
// AVANZAR
// ========================================

document.addEventListener(
    "contextmenu",
    function(evento) {

        if (
            !barridoActivo
        ) {

            return;

        }


        evento.preventDefault();


        siguienteElementoBarrido();

    }
);
