# ProyectoAutocrud
Cómo instalar dependencias: abre una terminal en la carpeta raíz y ejecuta "npm install", esto instalará esto instalará express, sequelize, mysql2 y dotenv.
cómo configurar .env: Crea un archivo llamado .env en la raíz del proyecto y define los datos de conexión a tu base de datos MySQL. Asegúrate de que la base de datos api_rest_db existe en tu MySQL.
cómo ejecutar migraciones/seed: No es necesario ejecutar comandos de migración manuales. Este proyecto utiliza Sequelize Sync. Al arrancar el servidor, el sistema revisa los modelos en la carpeta /models y crea las tablas automáticamente si no existen.
cómo lanzar el servidor: Para iniciar la aplicación, pones en consola el comando "node server.js" y si todo está correcto funcionará.
cómo ejecutar el AutoCRUD: Para generar el código de una nueva tabla, crea el modelo, añade tu archivo (ej. Producto.js) en la carpeta /models. Luego, ejecuta el script con el comando "node autocrud.js". Después, registra la ruta, abre server.js e importa la nueva ruta generada.
Con la siguiente ruta muestra los endpoints de productos: URL Base: http://localhost:3000/api/productos
Estas son las rutas: router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);
