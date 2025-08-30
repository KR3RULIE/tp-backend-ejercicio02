import { Router } from "express";
import { test } from "..controllers/colores.routes.js";

const router = Router();

router.route("/test").get(test);

export default router;
