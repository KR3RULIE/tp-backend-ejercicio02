import { Router } from "express";
import {
  borrarColor,
  crearColores,
  editarColor,
  leerColores,
  leerColorID,
} from "../controllers/colores.controllers.js";

const router = Router();

router.route("/").get(leerColores).post(crearColores);
router.route("/:id").get(leerColorID).delete(borrarColor).put(editarColor);

export default router;
