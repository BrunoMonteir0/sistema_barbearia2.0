import { Router } from "express";
import { listarHorariosDisponiveis } from "../services/horarios.service";

const router = Router();

router.get("/", async (req, res) => {

    const { data, funcionario_id } = req.query;

    const horarios = await listarHorariosDisponiveis(
        data as string,
        funcionario_id as string
    );

    res.json(horarios);
});

export default router;