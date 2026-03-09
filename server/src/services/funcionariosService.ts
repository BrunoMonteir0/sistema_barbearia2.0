import { pool } from "../db";

export async function listarFuncionarios() {
    try {

        const result = await pool.query(`
            SELECT
                f.id,
                u.nome,
                u.foto
            FROM funcionarios f
            JOIN usuarios u
                ON u.id = f.usuario_id
            WHERE u.ativo = true
            AND u.atendimento = true
            ORDER BY u.nome
        `);

        return result.rows;

    } catch (error) {
        console.error("Erro ao listar funcionários:", error);
        throw error;
    }
}