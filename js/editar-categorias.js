
(function() {

    const contenedor = document.getElementById(
        "contenedor-categorias"
    );

    const formulario = document.getElementById(
        "formulario-categoria"
    );

    const campoId = document.getElementById(
        "id-categoria"
    );

    const campoNombre = document.getElementById(
        "nombre-categoria"
    );

    const campoImagen = document.getElementById(
        "imagen-categoria"
    );

    const tituloFormulario = document.getElementById(
        "titulo-formulario"
    );

    const botonCancelar = document.getElementById(
        "cancelar-edicion"
    );

    const CLAVE = "categoriasPersonalizadas";

    let categorias = [];


    // CARGAR CATEGORÍAS

    async function cargarCategorias() {

        try {

            const respuesta = await fetch(
                "datos/categorias.json"
            );

            if (!respuesta.ok) {
                throw new Error("No se pudieron cargar las categorías");
            }

            const originales = await respuesta.json();

            const guardadas = JSON.parse(
                localStorage.getItem(CLAVE) || "[]"
            );

            categorias = originales;

            guardadas.forEach(function(modificada) {

                const indice = categorias.findIndex(
                    function(categoria) {
                        return String(categoria.id_categoria) ===
                               String(modificada.id_categoria);
                    }
                );

                if (indice !== -1) {
                    categorias[indice] = modificada;
                } else {
                    categorias.push(modificada);
                }

            });

            mostrarCategorias();

        } catch (error) {

            console.error(error);

            contenedor.textContent =
                "No se pudieron cargar las categorías.";

        }
    }


    // GUARDAR CAMBIOS

    function guardarCategorias() {

        const originales = categorias;

        localStorage.setItem(
            CLAVE,
            JSON.stringify(originales)
        );

    }


    // MOSTRAR CATEGORÍAS

    function mostrarCategorias() {

        contenedor.innerHTML = "";

        categorias.forEach(function(categoria) {

            const tarjeta = document.createElement("div");

            tarjeta.classList.add("tarjeta");

            tarjeta.innerHTML = `
                <img
                    src="imagenes/${categoria.imagen}"
                    alt="${categoria.nombre}"
                    width="100"
                >

                <h3>${categoria.nombre}</h3>

                <button type="button" class="editar">
                    ✏️ Editar
                </button>

                <button type="button" class="eliminar">
                    🗑️ Eliminar
                </button>
            `;

            tarjeta.querySelector(".editar").addEventListener(
                "click",
                function() {
                    editarCategoria(categoria.id_categoria);
                }
            );

            tarjeta.querySelector(".eliminar").addEventListener(
                "click",
                function() {
                    eliminarCategoria(categoria.id_categoria);
                }
            );

            contenedor.appendChild(tarjeta);

        });

    }


    // EDITAR CATEGORÍA

    function editarCategoria(id) {

        const categoria = categorias.find(
            function(elemento) {
                return String(elemento.id_categoria) === String(id);
            }
        );

        if (!categoria) return;

        campoId.value = categoria.id_categoria;
        campoNombre.value = categoria.nombre;
        campoImagen.value = categoria.imagen;

        tituloFormulario.textContent = "Editar categoría";

        botonCancelar.hidden = false;

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    }


    // CANCELAR EDICIÓN

    function cancelarEdicion() {

        formulario.reset();

        campoId.value = "";

        tituloFormulario.textContent = "Nueva categoría";

        botonCancelar.hidden = true;

    }


    // ELIMINAR CATEGORÍA

    function eliminarCategoria(id) {

        const tienePictogramas = JSON.parse(
            localStorage.getItem("pictogramasPersonalizados") || "[]"
        );

        // Comprobar también los pictogramas originales
        fetch("datos/pictogramas.json")
            .then(function(respuesta) {
                return respuesta.json();
            })
            .then(function(originales) {

                const pictogramas = originales.concat(tienePictogramas);

                const relacionados = pictogramas.some(
                    function(pictograma) {
                        return String(pictograma.id_categoria) === String(id);
                    }
                );

                if (relacionados) {

                    alert(
                        "Esta categoría tiene pictogramas asociados. " +
                        "Primero tenés que moverlos a otra categoría."
                    );

                    return;
                }

                if (!confirm("¿Querés eliminar esta categoría?")) {
                    return;
                }

                categorias = categorias.filter(
                    function(categoria) {
                        return String(categoria.id_categoria) !== String(id);
                    }
                );

                guardarCategorias();
                mostrarCategorias();

            })
            .catch(function(error) {
                console.error(error);
                alert("No se pudo comprobar si tiene pictogramas.");
            });

    }


    // GUARDAR FORMULARIO

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const id = campoId.value;

        const nombre = campoNombre.value.trim();

        const imagen = campoImagen.value.trim();

        if (!nombre || !imagen) {
            alert("Completá todos los campos.");
            return;
        }

        const repetida = categorias.some(function(categoria) {

            return categoria.nombre.toLowerCase() === nombre.toLowerCase()
                && String(categoria.id_categoria) !== String(id);

        });

        if (repetida) {
            alert("Ya existe una categoría con ese nombre.");
            return;
        }

        if (id) {

            const categoria = categorias.find(function(elemento) {
                return String(elemento.id_categoria) === String(id);
            });

            if (categoria) {
                categoria.nombre = nombre;
                categoria.imagen = imagen;
            }

        } else {

            const nuevoId = categorias.reduce(
                function(maximo, categoria) {
                    return Math.max(maximo, Number(categoria.id_categoria));
                },
                0
            ) + 1;

            categorias.push({
                id_categoria: nuevoId,
                nombre: nombre,
                imagen: imagen
            });

        }

        guardarCategorias();

        mostrarCategorias();

        cancelarEdicion();

        alert("Categoría guardada correctamente.");

    });


    botonCancelar.addEventListener(
        "click",
        cancelarEdicion
    );


    cargarCategorias();

})();
