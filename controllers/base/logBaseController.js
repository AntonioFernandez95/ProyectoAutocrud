// controllers/base/logBaseController.js
import * as logService from "../../services/logService.js";

export const getAll = async (req, res) => {
    try {
        const items = await logService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Log", error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await logService.getById(id);
        if (!item) return res.status(404).json({ message: "Log no encontrado" });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Log", error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newItem = await logService.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "Error al crear Log", error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedItem = await logService.update(id, req.body);
        if (!updatedItem) return res.status(404).json({ message: "Log no encontrado" });
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar Log", error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await logService.remove(id);
        if (!deleted) return res.status(404).json({ message: "Log no encontrado" });
        res.json({ message: "Log eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar Log", error: error.message });
    }
};
