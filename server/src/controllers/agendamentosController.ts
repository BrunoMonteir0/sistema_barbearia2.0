import { Request, Response } from "express";
import {
    buscarHorariosDisponiveis,
    salvarAgendamento,
    listarAgendamentos,
    buscarAgendamentoPorId
} from "../services/agendamentosService";

/*
LISTAR HORÁRIOS DISPONÍVEIS
*/
export async function horariosDisponiveis(req: Request, res: Response) {
    try {

        const { data, funcionario_id, servico_id } = req.query;

        if (!data || !funcionario_id || !servico_id) {
            return res.status(400).json({
                error: "data, funcionario_id e servico_id são obrigatórios"
            });
        }

        const horarios = await buscarHorariosDisponiveis(
            data as string,
            funcionario_id as string,
            servico_id as string
        );

        res.json(horarios);

    } catch (error) {

        console.error("Erro ao buscar horários:", error);

        res.status(500).json({
            error: "Erro ao buscar horários disponíveis"
        });

    }
}

export async function listar(req: Request, res: Response) {

    try {

        const agendamentos = await listarAgendamentos();

        res.json(agendamentos);

    } catch (error) {

        console.error("Erro ao listar agendamentos:", error);

        res.status(500).json({
            error: "Erro ao listar agendamentos"
        });

    }

    export async function buscar(req: Request, res: Response) {

        try {

            const { id } = req.params;

            const agendamento = await buscarAgendamentoPorId(id);

            if (!agendamento) {
                return res.status(404).json({
                    error: "Agendamento não encontrado"
                });
            }

            res.json(agendamento);

        } catch (error) {

            console.error("Erro ao buscar agendamento:", error);

            res.status(500).json({
                error: "Erro ao buscar agendamento"
            });

        }

    }
    /*
    CRIAR AGENDAMENTO
    */
    export async function criarAgendamento(req: Request, res: Response) {

        try {

            const agendamento = await salvarAgendamento(req.body);

            res.status(201).json(agendamento);

        } catch (error) {

            console.error("Erro ao criar agendamento:", error);

            res.status(400).json({
                error: "Horário já ocupado ou dados inválidos"
            });

        }

    }
