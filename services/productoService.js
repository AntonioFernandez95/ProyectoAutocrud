// services/productoService.js
import Producto from "../models/Producto.js";

export const getAll = async () => {
    return await Producto.findAll();
};

export const getById = async (id) => {
    return await Producto.findByPk(id);
};

export const create = async (data) => {
    return await Producto.create(data);
};

export const update = async (id, data) => {
    const item = await Producto.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

export const remove = async (id) => {
    const item = await Producto.findByPk(id);
    if (!item) return null;
    return await item.destroy();
};
