import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

const validarColor = [
  body("color").notEmpty().withMessage("El nombre del color es obligatorio"),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validarColor;
