async function cargarPictogramas() {

    const personalizados =
        localStorage.getItem("pictogramasPersonalizados");

    if (personalizados) {

        try {

            const pictogramas =
                JSON.parse(personalizados);

            console.log(
                "Usando pictogramas personalizados:",
                pictogramas
            );

            return pictogramas;

        } catch (error) {

            console.error(
                "Error en pictogramas personalizados:",
                error
            );
        }
    }

    const respuesta =
        await fetch("datos/pictogramas.json");

    if (!respuesta.ok) {
        throw new Error(
            "No se pudo cargar pictogramas.json"
        );
    }

    const pictogramas =
        await respuesta.json();

    console.log(
        "Usando pictogramas originales:",
        pictogramas
    );

    return pictogramas;
}