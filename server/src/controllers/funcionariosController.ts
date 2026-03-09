import { Request, Response } from "express";
import { listarFuncionarios } from "../services/funcionariosService";

export async function funcionarios(req: Request, res: Response) {

    try {

        const lista = await listarFuncionarios();

        res.json(lista);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Erro ao buscar funcionários"
        });

    }

}