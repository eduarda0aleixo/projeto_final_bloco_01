import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Eletronico } from "./src/model/Eletronico";
import { Acessorio } from "./src/model/Acessorio";

export function main(){

    let opcao: number;

    //Teste Classes
    let testEletronico = new Eletronico(1, "Smartphone", 2000, 10, "Samsung", "S23", "Bivolt", 12);
    let testAcessorio = new Acessorio(2, "Capa para Fone de Ouvido", 50, 30, "Preto", "Silicone", "Capa");

    testEletronico.visualizar();
    testAcessorio.visualizar();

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
        console.log("            8 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", colors.reset);

        opcao = readlinesync.questionInt("Entre com a opção desejada: ");

        if (opcao == 8) {
            console.log(colors.bg.black, colors.fg.magentastrong, "\nELETROHOUSE - O universo tec que você precisa!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 2:
                console.log(colors.fg.whitestrong, "\n\nListar todos os Produtos\n\n", colors.reset);

                keyPress();
                break;
            case 3:
                console.log(colors.fg.whitestrong, "\n\nConsultar Produtos por ID\n\n", colors.reset);

                keyPress();
                break;
            case 4:
                console.log(colors.fg.whitestrong,"\n\nAtualizar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 5:
                console.log(colors.fg.whitestrong, "\n\nDeletar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 6:
                console.log(colors.fg.whitestrong, "\n\nComprar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 7:
                console.log(colors.fg.whitestrong, "\n\nRepor Estoque\n\n", colors.reset);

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

