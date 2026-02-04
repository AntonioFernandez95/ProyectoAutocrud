// controllers/productoController.js
import * as BaseController from "./base/productoBaseController.js";

// Si necesitas sobrescribir una función, hazlo aquí. 
// Ejemplo: 
// export const create = async (req, res) => { ... validaciones ... await BaseController.create(req, res); }

export const getAll = BaseController.getAll;
export const getById = BaseController.getById;
export const create = BaseController.create;
export const update = BaseController.update;
export const remove = BaseController.remove;
