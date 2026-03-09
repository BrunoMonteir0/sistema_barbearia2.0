import express from "express";
import cors from "cors";
import servicosRoutes from "./routes/servicos";
import { pool } from "./db";
import agendamentosRoutes from "./routes/agendamentosRoutes";
import funcionariosRoutes from "./routes/funcionariosRoutes";


const app = express();

app.use(cors());
app.use(express.json());
app.use("/agendamentos", agendamentosRoutes);
app.use("/servicos", servicosRoutes);
app.use("/funcionarios", funcionariosRoutes);

async function testDB() {
    const result = await pool.query("SELECT NOW()");
    console.log("Banco conectado:", result.rows[0]);
}

testDB();

app.listen(3000, () => {
    console.log("API rodando na porta 3000");
});