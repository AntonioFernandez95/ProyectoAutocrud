// controllers/base/productoBaseController.js
import * as productoService from "../../services/productoService.js";

export const getAll = async (req, res) => {
    try {
        const items = await productoService.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Producto", error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await productoService.getById(id);
        if (!item) return res.status(404).json({ message: "Producto no encontrado" });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener Producto", error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newItem = await productoService.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "Error al crear Producto", error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedItem = await productoService.update(id, req.body);
        if (!updatedItem) return res.status(404).json({ message: "Producto no encontrado" });
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar Producto", error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await productoService.remove(id);
        if (!deleted) return res.status(404).json({ message: "Producto no encontrado" });
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar Producto", error: error.message });
    }
};
