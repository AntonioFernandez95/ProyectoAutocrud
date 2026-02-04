// models/Producto.js
import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js'; // Asegúrate que esta ruta sea correcta

class Producto extends Model {}

Producto.init({
  nombre: DataTypes.STRING,
  precio: DataTypes.FLOAT
}, { sequelize, modelName: 'producto' });

export default Producto;