import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    
    // MÉTODOS DO CRUD (CREATE, READ, UPDATE, DELETE)

    listarTodos(): void;
    procurarPorId(numero: number): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(numero: number): void;
}