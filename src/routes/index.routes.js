import coloresRoutes from "./colores.routes.js";
import { Router } from "express";

const router = Router();

router.use("colore", coloresRoutes);

export default router;
