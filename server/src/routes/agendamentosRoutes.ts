import {
    horariosDisponiveis,
    criarAgendamento,
    listar,
    buscar
} from "../controllers/agendamentosController";

const router = Router();

router.get("/", listar);

router.get("/horarios", horariosDisponiveis);

router.get("/:id", buscar);

router.post("/", criarAgendamento);

export default router;