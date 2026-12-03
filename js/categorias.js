const contenedor = document.getElementById("contenedor-categorias");

async function cargarCategorias() {

    try {

        console.log("Iniciando base de datos...");

        // Iniciar SQLite
        const resultado = await iniciarBaseDatos();

        if (!resultado) {
            throw new Error("No se pudo iniciar SQLite");
        }

        console.log("SQLite iniciado correctamente.");

        // Consultar las categorías
        const resultadoCategorias = await CapacitorSQLite.query({
            database: "comunicar",
            statement: "SELECT * FROM categorias ORDER BY id_categoria",
            values: []
        });

        const categorias = resultadoCategorias.values;

        console.log("Categorías recibidas:", categorias);

        // Limpiar el contenedor
        contenedor.innerHTML = "";

        // Mostrar categorías
        categorias.forEach(categoria => {

            const tarjeta = document.createElement("button");

            tarjeta.classList.add("tarjeta");

            tarjeta.innerHTML = `
                <img src="imagenes/${categoria.imagen}">
                <span>${categoria.nombre}</span>
            `;

            tarjeta.onclick = function() {

                location.href =
                    "mensaje.html?categoria=" +
                    categoria.id_categoria;

            };

            contenedor.appendChild(tarjeta);
        });

    } catch (error) {

        console.error("Error al cargar categorías:", error);

        contenedor.innerHTML =
            "<p>No se pudieron cargar las categorías.</p>";
    }
}


// Esperar a que la página esté cargada
document.addEventListener("DOMContentLoaded", cargarCategorias);