import { Router } from "express";
import { leerColores, test } from "../controllers/colores.controllers.js";

const router = Router();

router.route("/test").get(test);
router.route("/").get(leerColores);

export default router;
