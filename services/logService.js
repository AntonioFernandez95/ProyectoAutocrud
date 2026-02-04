// services/logService.js
import Log from "../models/Log.js";

export const getAll = async () => {
    return await Log.findAll();
};

export const getById = async (id) => {
    return await Log.findByPk(id);
};

export const create = async (data) => {
    return await Log.create(data);
};

export const update = async (id, data) => {
    const item = await Log.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

export const remove = async (id) => {
    const item = await Log.findByPk(id);
    if (!item) return null;
    return await item.destroy();
};
