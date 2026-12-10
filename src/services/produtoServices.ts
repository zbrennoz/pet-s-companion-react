import { api } from './api';
import type { Produto, ProdutoRequest } from '../types/Produto';

const produtoService = {
    async listar(): Promise<Produto[]> {
        const resposta = await api.get<Produto[]>('/produtos');
        return resposta.data;
    },
    async buscar(id: number): Promise<Produto> {
        const resposta = await api.get<Produto>(`/produtos/${id}`);
        return resposta.data;
    },

    async atualizar(id: number, dados: ProdutoRequest){
        const resposta = await api.put<Produto>(`produtos/${id}`, dados);
        return resposta.data;
    },
    async salvar(): Promise<Produto[]> {
        const resposta = await api.get<Produto[]>(`/produtos`);
        return resposta.data;
    },

       async excluir(id:number) {
        await api.delete(`produtos/${id}`)
    }
    
};

export default produtoService;