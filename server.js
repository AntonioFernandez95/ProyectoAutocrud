import express from 'express';
import { sequelize } from './config/db.js';

// Importar rutas generadas
// NOTA: Si creas un modelo nuevo, recuerda importar su ruta aquí
import productoRoutes from './routes/productoRoutes.js';
import logRoutes from './routes/logRoutes.js'; 
import clienteRoutes from './routes/clienteRoutes.js';

const app = express();
app.use(express.json());

// Usar rutas
app.use('/api/productos', productoRoutes);
app.use('/api/logs', logRoutes);
app.use('/clientes', clienteRoutes);
const PORT = process.env.PORT || 3000;

async function start() {
    try {
        await sequelize.sync({ force: false }); // Crea tablas si no existen
        app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
    } catch (e) {
        console.error(e);
    }
}
start();