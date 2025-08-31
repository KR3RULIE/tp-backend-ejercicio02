import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";
import Color from "../models/color.js";

const validarColor = [
  body("color")
    .notEmpty()
    .withMessage("El nombre del color es obligatorio")
    .isLength({ min: 2, max: 100 })
    .withMessage("El color debe tener entre 2 y 100 caracteres")
    .custom(async (value) => {
      const existe = await Color.findOne({ color: value });
      if (existe) {
        throw new Error("El color ya existe en la base de datos");
      }
      return true;
    }),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validarColor;
