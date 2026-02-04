import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js'; // Asegúrate de que esta ruta a db.js es correcta

class Cliente extends Model {}

Cliente.init({
    // Define aquí tus columnas
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING
    }
}, {
    sequelize,
    modelName: 'Cliente', // Es buena práctica ponerlo en singular
    tableName: 'clientes', // Opcional: nombre de la tabla en BD
    timestamps: true
});

// ESTA ES LA LÍNEA QUE TE FALTA O ESTÁ MAL:
export default Cliente;