import { Acessorio } from "../model/Acessorio";
import { Eletronico } from "../model/Eletronico";
import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository{
    
    //Polimorfismo
    private listaProduto: Array<Produto> = new Array <Produto>();
    private id: number = 0
    
    
    procurarPorId(id: number): void {
        let buscaProduto = this.buscarNoArray(id);

        if (buscaProduto != null){
            buscaProduto.visualizar();
        }else
           console.log(colors.fg.red,`\nO Produto de ID ${id} não foi encontrada!`, colors.reset);
    }
    
    listarTodas(): void {
        for (let produto of this.listaProduto) {
            produto.visualizar();
        }
    }

    listarPorCategoria(tipo: number): void {
        let filtrados = this.listaProduto.filter(item => {
            if (tipo === 1) return item instanceof Eletronico;
            if (tipo === 2) return item instanceof Acessorio;
            return false;
        });
    
    filtrados.forEach(p => p.visualizar());
}

    cadastrar(produto: Produto): void {
        this.listaProduto.push(produto);
        console.log(colors.fg.green, `\nO Produto ID ${produto.id} foi cadastrado com sucesso!`)
    }
    
    atualizar(produto: Produto): void {
        let buscaProduto = this.buscarNoArray(produto.id);

        if(buscaProduto != null){
            this.listaProduto[this.listaProduto.indexOf(buscaProduto)] = produto
            console.log(colors.fg.green, `\nO Produto de ID: ${produto.id} foi atualizado com sucesso!`, colors.reset);
        } else
            console.log(colors.fg.red, `\nO Produto de ID: ${produto.id} não foi encontrado!`, colors.reset);
    }

    
    deletar(id: number): void {
        let buscaProduto = this.buscarNoArray(id);

        if (buscaProduto != null) {
            this.listaProduto.splice(this.listaProduto.indexOf(buscaProduto), 1);
            console.log(colors.fg.green,`\nO Produto de ID: ${id} foi deletado com sucesso!`, colors.reset);
        }else
            console.log(colors.fg.red,`"\nO Produto de ID: ${id} não foi encontrado!`, colors.reset);
    }
    
    comprar(id: number, quantidade: number): void {
        let produto = this.buscarNoArray(id)

        if (quantidade <= 0) {
            console.log(colors.fg.red,`\nQuantidade inválida!`, colors.reset);
            return;
        }

        if(produto !== null){
            if(produto.comprar(quantidade)) {
                console.log(colors.fg.green,`Compra realizada com sucesso! Novo estoque: ${produto.estoque}`, colors.reset);
            }else{
                console.log(colors.fg.red,`\nNão foi possível realizar a compra!`, colors.reset);
            }
        }else {
            console.log(colors.fg.red,`\n Produto de ID: ${id} não encontrado!`, colors.reset);
        }
    }
    
    repor(id: number, quantidade: number): void {
        let produto = this.buscarNoArray(id);
        
        if (produto) {
            produto.repor(quantidade);
            console.log(colors.fg.green,`\nEstoque reposto! Novo estoque: ${produto.estoque}`, colors.reset);
        } else {
            console.log(colors.fg.red,`\nProduto ID ${id} não encontrado!`, colors.reset);
        }
    }
    
    // Métodos Auxiliares
        // Gerando ID
    public gerarId(): number {
        return ++this.id;
    }

        // Checa a existência do Produto
    public buscarNoArray(id: number): Produto | null {

        for (let produto of this.listaProduto){
            if (produto.id === id)
                return produto
        }
        return null
    }
    

}