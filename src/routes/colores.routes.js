import { Router } from "express";
import {
  crearColores,
  leerColores,
  leerColorID,
  test,
} from "../controllers/colores.controllers.js";

const router = Router();

router.route("/test").get(test);
router.route("/").get(leerColores).post(crearColores);
router.route("/:id").get(leerColorID);

export default router;
