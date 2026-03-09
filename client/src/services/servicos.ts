import { api } from "./api";

export async function listarServicos() {
    return api("/servicos");
}