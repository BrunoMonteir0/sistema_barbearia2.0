import { Router } from "express";
import { funcionarios } from "../controllers/funcionariosController";

const router = Router();

router.get("/", funcionarios);

export default router;