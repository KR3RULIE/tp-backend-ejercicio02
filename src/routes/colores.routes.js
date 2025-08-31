import { Router } from "express";
import {
  borrarColor,
  crearColores,
  editarColor,
  leerColores,
  leerColorID,
} from "../controllers/colores.controllers.js";
import validarColor from "../middleware/validarColor.js";

const router = Router();

router.route("/").get(leerColores).post(validarColor, crearColores);
router.route("/:id").get(leerColorID).delete(borrarColor).put(editarColor);

export default router;
