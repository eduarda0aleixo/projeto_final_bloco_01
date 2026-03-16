import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    // CRUD 
    procurarPorId(id: number): void;
    listarTodas(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
    
    // Métodos Produto
    comprar(id: number, quantidade: number): void;
    repor(id: number, quantidade: number): void;
}