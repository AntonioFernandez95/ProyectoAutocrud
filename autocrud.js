import fs from "fs";
import path from "path";

// Configuración de rutas
const modelsPath = "./models";
const routesPath = "./routes";
const controllersPath = "./controllers";
const baseControllersPath = "./controllers/base";
const servicesPath = "./services";

// Crear directorios necesarios
const directories = [routesPath, controllersPath, baseControllersPath, servicesPath];
directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Filtramos modelos
const models = fs.readdirSync(modelsPath)
    .filter(f => f.endsWith(".js") && f !== "init-models.js");

console.log(`🔎 Modelos encontrados: ${models.length}`);

for (const modelFile of models) {
    const modelName = path.basename(modelFile, ".js"); // Ej: Productos
    const modelClass = modelName.charAt(0).toUpperCase() + modelName.slice(1); // Productos
    
    const singular = modelName.replace(/s$/, ""); 
    const instanceName = singular.toLowerCase(); // producto

    // ---------------------------------------------------------
    // 1. GENERAR SERVICIO (CORREGIDO)
    // ---------------------------------------------------------
    // Eliminamos la reinicialización. Usamos el modelo importado directamente.
    const serviceContent = `// services/${instanceName}Service.js
import ${modelName} from "../models/${modelFile}";

export const getAll = async () => {
    return await ${modelName}.findAll();
};

export const getById = async (id) => {
    return await ${modelName}.findByPk(id);
};

export const create = async (data) => {
    return await ${modelName}.create(data);
};

export const update = async (id, data) => {
    const item = await ${modelName}.findByPk(id);
    if (!item) return null;
    return await item.update(data);
};

export const remove = async (id) => {
    const item = await ${modelName}.findByPk(id);
    if (!item) return null;
    return await item.destroy();
};
`;
    fs.writeFileSync(`${servicesPath}/${instanceName}Service.js`, serviceContent);


    // ---------------------------------------------------------
    // 2. GENERAR CONTROLADOR BASE
    // ---------------------------------------------------------
    const baseControllerContent = `// controllers/base/${instanceName}BaseController.js
import * as ${instanceName}Service from "../../services/${instanceName}Service.js";

export const getAll = async (req, res) => {
    try {
        const items = await ${instanceName}Service.getAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener ${modelName}", error: error.message });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await ${instanceName}Service.getById(id);
        if (!item) return res.status(404).json({ message: "${singular} no encontrado" });
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener ${singular}", error: error.message });
    }
};

export const create = async (req, res) => {
    try {
        const newItem = await ${instanceName}Service.create(req.body);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "Error al crear ${singular}", error: error.message });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedItem = await ${instanceName}Service.update(id, req.body);
        if (!updatedItem) return res.status(404).json({ message: "${singular} no encontrado" });
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar ${singular}", error: error.message });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await ${instanceName}Service.remove(id);
        if (!deleted) return res.status(404).json({ message: "${singular} no encontrado" });
        res.json({ message: "${singular} eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar ${singular}", error: error.message });
    }
};
`;
    fs.writeFileSync(`${baseControllersPath}/${instanceName}BaseController.js`, baseControllerContent);


    // ---------------------------------------------------------
    // 3. GENERAR CONTROLADOR ESPECÍFICO
    // ---------------------------------------------------------
    const controllerPath = `${controllersPath}/${instanceName}Controller.js`;
    if (!fs.existsSync(controllerPath)) {
        const controllerContent = `// controllers/${instanceName}Controller.js
import * as BaseController from "./base/${instanceName}BaseController.js";

export const getAll = BaseController.getAll;
export const getById = BaseController.getById;
export const create = BaseController.create;
export const update = BaseController.update;
export const remove = BaseController.remove;
`;
        fs.writeFileSync(controllerPath, controllerContent);
    }


    // ---------------------------------------------------------
    // 4. GENERAR RUTA
    // ---------------------------------------------------------
    const routeContent = `// routes/${instanceName}Routes.js
import express from "express";
import { getAll, getById, create, update, remove } from "../controllers/${instanceName}Controller.js";

const router = express.Router();

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;
`;
    fs.writeFileSync(`${routesPath}/${instanceName}Routes.js`, routeContent);

    console.log(`✅ CRUD generado para: ${modelName}`);
}

console.log("\n🎉 Proceso finalizado.");