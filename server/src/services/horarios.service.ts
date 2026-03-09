import { pool } from "../db";

export async function listarHorariosDisponiveis(data: string, funcionarioId: string) {
    const result = await pool.query(
        `
    WITH horarios_funcionario AS (
        SELECT jsonb_array_elements_text(
            f.horarios -> CASE EXTRACT(DOW FROM $1::date)
                WHEN 0 THEN 'domingo'
                WHEN 1 THEN 'segunda'
                WHEN 2 THEN 'terca'
                WHEN 3 THEN 'quarta'
                WHEN 4 THEN 'quinta'
                WHEN 5 THEN 'sexta'
                WHEN 6 THEN 'sabado'
            END
        )::time AS horario
        FROM funcionarios f
        WHERE f.id = $2
    ),
    horarios_ocupados AS (
        SELECT horario
        FROM agendamentos
        WHERE funcionario_id = $2
        AND data = $1
    )
    SELECT horario
    FROM horarios_funcionario
    WHERE horario NOT IN (
        SELECT horario FROM horarios_ocupados
    )
    ORDER BY horario
    `,
        [data, funcionarioId]
    );

    return result.rows;
}