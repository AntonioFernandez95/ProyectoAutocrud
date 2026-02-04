// controllers/base/clienteBaseController.js
import * as clienteService from "../../services/clienteService.js";

export const getAll = async (req, res) => {
    try {
        const items = await clienteService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Cliente", error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await clienteService.getById(id);
        if (!item) return res.status(404).json({ message: "Cliente no encontrado" });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Cliente", error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newItem = await clienteService.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "Error al crear Cliente", error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedItem = await clienteService.update(id, req.body);
        if (!updatedItem) return res.status(404).json({ message: "Cliente no encontrado" });
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar Cliente", error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await clienteService.remove(id);
        if (!deleted) return res.status(404).json({ message: "Cliente no encontrado" });
        res.json({ message: "Cliente eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar Cliente", error: error.message });
    }
};
