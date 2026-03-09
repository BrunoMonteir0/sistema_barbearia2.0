import { Router } from "express";
import { pool } from "../db";

const router = Router();

router.get("/", async (req, res) => {
    const result = await pool.query(
        "SELECT id, nome, preco, duracao_minutos, imagem FROM servicos WHERE ativo = true"
    );

    res.json(result.rows);
});

export default router;