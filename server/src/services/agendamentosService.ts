import { pool } from "../db";
import { cache } from "../cache";

export async function buscarHorariosDisponiveis(
    data: string,
    funcionarioId: string,
    servicoId: string
) {

    const cacheKey = `horarios-${funcionarioId}-${data}-${servicoId}`;

    const cached = cache.get(cacheKey);

    if (cached) {
        return cached;
    }

    const result = await pool.query(
        `
WITH servico AS (
    SELECT duracao_minutos
    FROM servicos
    WHERE id = $3
),

horarios_funcionario AS (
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

agendamentos_dia AS (
    SELECT
        a.hora AS inicio,
        (a.hora + (s.duracao_minutos || ' minutes')::interval) AS fim
    FROM agendamentos a
    JOIN servicos s ON s.id = a.servico_id
    WHERE a.funcionario_id = $2
    AND a.data = $1
),

bloqueios AS (
    SELECT hora_inicio, hora_fim
    FROM bloqueios_agenda
    WHERE funcionario_id = $2
    AND data = $1
)

SELECT hf.horario
FROM horarios_funcionario hf, servico s
WHERE NOT EXISTS (
    SELECT 1
    FROM agendamentos_dia ad
    WHERE
        hf.horario < ad.fim
        AND
        (hf.horario + (s.duracao_minutos || ' minutes')::interval) > ad.inicio
)
AND NOT EXISTS (
    SELECT 1
    FROM bloqueios b
    WHERE
        hf.horario < b.hora_fim
        AND
        (hf.horario + (s.duracao_minutos || ' minutes')::interval) > b.hora_inicio
)
ORDER BY hf.horario
`,
        [data, funcionarioId, servicoId]
    );

    cache.set(cacheKey, result.rows);

    return result.rows;
}
export async function salvarAgendamento({
    data,
    hora,
    funcionario_id,
    servico_id
}: {
    data: string;
    hora: string;
    funcionario_id: string;
    servico_id: string;
}) {

    const result = await pool.query(
        `
        INSERT INTO agendamentos (
            data,
            hora,
            funcionario_id,
            servico_id
        )
        VALUES ($1,$2,$3,$4)
        RETURNING *
        `,
        [data, hora, funcionario_id, servico_id]
    );

    return result.rows[0];
}
export async function listarAgendamentos() {
    const result = await pool.query(`
        SELECT *
        FROM agendamentos
        ORDER BY data, hora
    `);

    return result.rows;
}
export async function buscarAgendamentoPorId(id: string) {

    const result = await pool.query(
        `SELECT * FROM agendamentos WHERE id = $1`,
        [id]
    );

    return result.rows[0];
}