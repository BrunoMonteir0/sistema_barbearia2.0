import { pool } from "../db";

export async function listarServicos() {

    const result = await pool.query(`
        SELECT
            id,
            nome,
            preco,
            duracao_minutos,
            imagem
        FROM servicos
        WHERE ativo = true
        ORDER BY nome
    `);

    return result.rows;

}