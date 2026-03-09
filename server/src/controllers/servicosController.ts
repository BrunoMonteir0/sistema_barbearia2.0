import { Request, Response } from "express";
import { listarServicos } from "../services/servicosService";

export async function servicos(req: Request, res: Response) {

    try {

        const lista = await listarServicos();

        res.json(lista);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Erro ao buscar serviços"
        });

    }

}