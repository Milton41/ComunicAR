const CapacitorSQLite = window.Capacitor.Plugins.CapacitorSQLite;

let db = null;

async function iniciarBaseDatos() {

    try {

        console.log("Iniciando SQLite...");

        // Copiar la base incluida en la aplicación
        // y reemplazar la que exista anteriormente.
        await CapacitorSQLite.copyFromAssets({
            overwrite: true
        });

        console.log("Base de datos copiada desde assets.");

        // Crear la conexión
        try {

            await CapacitorSQLite.createConnection({
                database: "comunicar",
                encrypted: false,
                mode: "no-encryption",
                version: 1,
                readonly: false
            });

            console.log("Conexión SQLite creada.");

        } catch (error) {

            if (!error.message.includes("already exists")) {
                throw error;
            }

            console.log("La conexión SQLite ya existía.");
        }

        // Abrir la base de datos
        await CapacitorSQLite.open({
            database: "comunicar"
        });

        console.log("Base de datos abierta correctamente.");

        db = CapacitorSQLite;

        return true;

    } catch (error) {

        console.error("Error al iniciar SQLite:", error);

        return false;
    }
}