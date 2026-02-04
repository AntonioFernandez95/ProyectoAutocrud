// services/clienteService.js
import Cliente from "../models/Cliente.js";

export const getAll = async () => {
    return await Cliente.findAll();
};

export const getById = async (id) => {
    return await Cliente.findByPk(id);
};

export const create = async (data) => {
    return await Cliente.create(data);
};

export const update = async (id, data) => {
    const item = await Cliente.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

export const remove = async (id) => {
    const item = await Cliente.findByPk(id);
    if (!item) return null;
    return await item.destroy();
};
