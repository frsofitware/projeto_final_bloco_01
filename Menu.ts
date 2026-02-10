import { Colors } from './src/util/Colors';
import { Input } from './src/util/Input';
import { Produto } from './src/model/Produto';
import { ProdutoPlanta } from './src/model/ProdutoPlanta';
import { ProdutoJardinagem } from './src/model/ProdutoJardinagem';


export function main() {

    let opcao: number;


// TESTE DE APLICAÇÃO DE PRODUTO PLANTA & PRODUTO JARDINAGEM EM CONSOLE.

    const testePlanta: ProdutoPlanta = new ProdutoPlanta (1, 1, 'Orquídea', 200, 4);
    testePlanta.visualizar();

    const testeJardinagem: ProdutoJardinagem = new ProdutoJardinagem (2, 2, 'Vaso de Plástico', 20, 2, "Fibra de Coco");
    testeJardinagem.visualizar();

    while (true) {
        console.log(Colors.bg.black, Colors.fg.magenta, `
╔═════════════════════════════════════════════════════════════╗
║                                                             ║
║     █████╗   ███████╗ ██████╗   ██╗ ████████╗  ██╗  ██╗     ║
║    ██╔══██╗  ██╔════╝ ██╔══██╗  ██║ ╚══██╔══╝  ██║  ██║     ║
║    ███████║  █████╗   ██████╔╝  ██║    ██║     ███████║     ║
║    ██╔══██║  ██╔══╝   ██╔══██╗  ██║    ██║     ██╔══██║     ║
║    ██║  ██║  ███████╗ ██║  ██║  ██║    ██║     ██║  ██║     ║
║    ╚═╝  ╚═╝  ╚══════╝ ╚═╝  ╚═╝  ╚═╝    ╚═╝     ╚═╝  ╚═╝     ║
║       ---  FLOWERS BLOOMING IN THE SECTOR 5 SLUMS  ---      ║
║    -----------------------------------------------------    ║
║                                                             ║
║                [1] ➜ Listar todos os Produtos.              ║
║                [2] ➜ Listar Produto pelo ID.                ║
║                [3] ➜ Cadastrar Produto.                     ║
║                [4] ➜ Atualizar Produto.                     ║
║                [5] ➜ Apagar Produto.                        ║
║                [0] ➜ Sair.                                  ║
║                                                             ║
║    ----------------------------------------------------     ║
║        "No matter what happens, don't let go of hope."      ║
╚═════════════════════════════════════════════════════════════╝
`, Colors.reset);

        console.log(" Entre com a opção desejada:                               ")
        opcao = Input.questionInt(" >> ")

        if (opcao === 0) {
            console.log(Colors.fg.green, "\nFloricultura da Aerith - Uma flor para iluminar\no seu dia em Midgar.");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\n\nListar todos os Produtos\n\n", Colors.reset);
                
                keyPress()
                break;
            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar Produto por ID\n\n", Colors.reset);

                keyPress()
                break;
            case 3:
                console.log(Colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", Colors.reset);

                keyPress()
                break;
            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar Produto\n\n", Colors.reset);

                keyPress()
                break;
            case 5:
                console.log(Colors.fg.whitestrong, "\n\nApagar Produto\n\n", Colors.reset);

                keyPress()
                break;
       
            default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);

                keyPress()
        }
    }

}

// CRIANDO O SOBRE

export function sobre(): void {
    console.log(Colors.fg.magentastrong, `
╔═══════════════════════════════════════════════════════════╗
║      ---------------------------------------------        ║
║   Projeto desenvolvido por: Sofia Sabrina Silva           ║
║   Email:  sofiasabrinasilva@gmail.com                     ║
║   GitHub: github.com/frsofitware.com                      ║
║      ---------------------------------------------        ║
╚═══════════════════════════════════════════════════════════╝`, Colors.reset)
}

// FUNÇÃO DE PAUSA DO MENU

function keyPress(): void {
    console.log(Colors.reset,"\nPressione enter para continuar...");
    Input.prompt();
}

main();