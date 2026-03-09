import { Router } from "express";
import { servicos } from "../controllers/servicosController";

const router = Router();

router.get("/", servicos);

export default router;