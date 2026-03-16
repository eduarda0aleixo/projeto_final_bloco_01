import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Eletronico } from "./src/model/Eletronico";
import { Acessorio } from "./src/model/Acessorio";
import { ProdutoController } from "./src/controller/ProdutoController";

export function main(){

    let opcao: number;

    let produtos: ProdutoController = new ProdutoController();

    let id, preco, estoque, garantiaMeses, quantidade: number;
    let nome, marca, modelo, voltagem, cor, material, tipo: string;
    const tiposProdutos = ['Eletrônico', 'Acessório'];

    //Teste Classes
    let eletronico1 = new Eletronico(
        produtos.gerarId(), "Smartphone Galaxy", 1999.99, 10, 
        "Samsung", "S23", "Bivolt", 12
    );
    produtos.cadastrar(eletronico1);

    let eletronico2 = new Eletronico(
        produtos.gerarId(), "Notebook Dell", 3500.00, 5, 
        "Dell", "Inspiron", "Bivolt", 24
    );
    produtos.cadastrar(eletronico2);

    let acessorio1 = new Acessorio(
        produtos.gerarId(), "Capa de Silicone", 58.90, 30,
        "Preto", "Silicone", "Capa"
    );
    produtos.cadastrar(acessorio1);

    let acessorio2 = new Acessorio(
        produtos.gerarId(), "Fone Bluetooth", 70.00, 15,
        "Branco", "Plástico", "Fone"
    );
    produtos.cadastrar(acessorio2);

    while(true){
        console.log(colors.bg.black, colors.fg.blue,
                    "*****************************************************");
        console.log("                                                     ");
        console.log("                    ELETROHOUSE                      ");
        console.log("a Loja de eletrônicos que possui tudo que você precisa");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar todos os Produtos             ");
        console.log("            3 - Consultar Produtos por ID            ");
        console.log("            4 - Atualizar Produtos                   ");
        console.log("            5 - Deletar Produto                      ");
        console.log("            6 - Comprar Produto                      ");
        console.log("            7 - Repor estoque                        ");
        console.log("            8 - Listar por Categoria                 ");
        console.log("            9 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);

        opcao = readlinesync.questionInt("Entre com a opção desejada: ");

        if (opcao == 9) {
            console.log(colors.bg.black, colors.fg.magentastrong, "\nELETROHOUSE - O universo tec que você precisa!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", colors.reset);
                try{
                nome = readlinesync.question("Digite o nome do produto: ");
                if(!nome || nome.trim() === ""){
                    throw new Error("O Nome do produto não pode ser vazio!");
                };

                preco = readlinesync.questionFloat("Digite o preço do produto (R$): ");
                if (preco <= 0) {
                    throw new Error("Preço deve ser maior que zero!");
                }

                estoque = readlinesync.questionInt("Digite a quantidade em estoque: ");
                if (estoque < 0) {
                    throw new Error("Estoque não pode ser negativo!");
                }

                console.log("\nTipo do produto:");
                let tipoEscolha = readlinesync.keyInSelect(tiposProdutos, "Escolha: ") + 1;
                
                if (tipoEscolha === 1) { 
                    marca = readlinesync.question("Digite a marca: ");
                    modelo = readlinesync.question("Digite o modelo: ");
                    voltagem = readlinesync.question("Digite a voltagem (110V, 220V, Bivolt): ");
                    garantiaMeses = readlinesync.questionInt("Digite a garantia (em meses): ");
                    
                    let novoEletronico = new Eletronico(produtos.gerarId(), nome, preco, estoque, marca, modelo, voltagem, garantiaMeses);
                    
                    produtos.cadastrar(novoEletronico);
                    
                } else if (tipoEscolha === 2) { 
                    cor = readlinesync.question("Digite a cor: ");
                    material = readlinesync.question("Digite o material: ");
                    tipo = readlinesync.question("Digite o tipo do acessório (Capa, Fone, Película, etc): ");
                    
                    let novoAcessorio = new Acessorio(produtos.gerarId(), nome, preco, estoque, cor, material, tipo);
                    
                    produtos.cadastrar(novoAcessorio);
                } else {
                    throw new Error("Operação cancelada pelo usuário")
                }

            } 
            catch (error) {
                console.log(error);
            }


                keyPress();
                break;

            case 2:
                console.log(colors.fg.whitestrong, "\n\nListar todos os Produtos\n\n", colors.reset);

                produtos.listarTodas();

                keyPress();
                break;

            case 3:
                console.log(colors.fg.whitestrong, "\n\nConsultar Produtos por ID\n\n", colors.reset);

                id = readlinesync.questionInt("Digite o ID do produto: ");
                produtos.procurarPorId(id);

                keyPress();
                break;

            case 4:
                console.log(colors.fg.whitestrong,"\n\nAtualizar Produto\n\n", colors.reset);

                id = readlinesync.questionInt("Digite o ID do produto que deseja atualizar: ");
                let produto = produtos.buscarNoArray(id);

                if(produto){

                    console.log("\n DADOS ATUAIS DO PRODUTO:");
                    produto.visualizar();
                    console.log("\n--- DIGITE OS NOVOS DADOS ---");

                    let novoNome = readlinesync.question("Digite o novo nome: ");
                    let novoPreco = readlinesync.questionFloat("Digite o novo preço (R$): ");
                    let novoEstoque = readlinesync.questionInt("Digite a nova quantidade em estoque: ");
                    
                    if (produto instanceof Eletronico) {
                    
                        let novaMarca = readlinesync.question("Digite a nova marca: ");
                        let novoModelo = readlinesync.question("Digite o novo modelo: ");
                        let novaVoltagem = readlinesync.question("Digite a nova voltagem (110V, 220V, Bivolt): ");
                        let novaGarantia = readlinesync.questionInt("Digite a nova garantia (em meses): ");
                        
                        let produtoAtualizado = new Eletronico(id, novoNome, novoPreco, novoEstoque, novaMarca, novoModelo, novaVoltagem, novaGarantia);
                        
                        produtos.atualizar(produtoAtualizado);
                        
                    } else if (produto instanceof Acessorio) {

                        let novaCor = readlinesync.question("Digite a nova cor: ");
                        let novoMaterial = readlinesync.question("Digite o novo material: ");
                        let novoTipo = readlinesync.question("Digite o novo tipo do acessório (Capa, Fone, Película, etc): ");

                        let produtoAtualizado = new Acessorio(id, novoNome, novoPreco, novoEstoque, novaCor, novoMaterial, novoTipo);
                    
                        produtos.atualizar(produtoAtualizado);
                    }
                } else {
                    console.log(colors.fg.red, `\nProduto ID ${id} não encontrado!`, colors.reset);
                }
                
                keyPress();
                break;

            case 5:
                console.log(colors.fg.whitestrong, "\n\nDeletar Produto\n\n", colors.reset);

                id = readlinesync.questionInt("Digite o ID do produto que deseja deletar: ");
                
                produtos.deletar(id);

                keyPress();
                break;

            case 6:
                console.log(colors.fg.whitestrong, "\n\nComprar Produto\n\n", colors.reset);

                id = readlinesync.questionInt("Digite o ID do produto que deseja comprar: ");

                quantidade = readlinesync.questionInt("Digite a quantidade desejada: ");
                
                produtos.comprar(id, quantidade);
                
                keyPress();
                break;

            case 7:
                console.log(colors.fg.whitestrong, "\n\nRepor Estoque\n\n", colors.reset);

                id = readlinesync.questionInt("Digite o ID do produto para repor estoque: ");
                
                quantidade = readlinesync.questionInt("Digite a quantidade a adicionar: ");
                
                produtos.repor(id, quantidade);

                keyPress();
                break;

            case 8:
                console.log("\n\nLISTAR POR CATEGORIA\n\n");
                console.log("1 - Apenas Eletrônicos");
                console.log("2 - Apenas Acessórios");
                let cat = readlinesync.questionInt("Escolha: ");
                produtos.listarPorCategoria(cat);

                keyPress();
                break;

            default:
                console.log(colors.fg.whitestrong, "\nOpção Inválida!\n", colors.reset);

                keyPress();
                break;
        }
    }

}

function sobre(): void {  

    console.log(`\n*****************************************************
            Projeto Desenvolvido por: 
            Eduarda Silva Aleixo - eduada.aleixo07@gmail.com
            https://github.com/eduarda0aleixo
*****************************************************`);
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();

