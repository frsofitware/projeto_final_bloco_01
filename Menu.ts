import { Colors } from './src/util/Colors';
import { Input } from './src/util/Input';
import { ProdutoPlanta } from './src/model/ProdutoPlanta';
import { ProdutoJardinagem } from './src/model/ProdutoJardinagem';
import { ProdutoController } from './src/controller/ProdutoController';

// INSTÂNCIA GLOBAL DA CONTROLLER.

const produtos = new ProdutoController();

// ARRAYS DE OPÇÕES.

const tiposProdutos = ["Produto Planta", "Produto de Jardinagem"];
const estagiosPlanta = ["Semente", "Broto", "Crescimento", "Adulta", "Floração"];
const categoriasJardinagem = ["Ferramentas", "Recipientes", "Insumos", "Acessórios"];

export function main() {
    let opcao: number;
    
    criarProdutosTeste();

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

        console.log(" Entre com a opcao desejada");
        opcao = Input.questionInt(">> ");

        if (opcao === 0) {
            console.log(Colors.fg.green, "\n   Floricultura da Aerith - Uma flor para iluminar seu dia.");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\nListar todos os Produtos\n", Colors.reset);
                produtos.listarTodos();
                keyPress();
                break;

            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar Produto por ID\n\n", Colors.reset);
                consultarPorId();
                keyPress();
                break;

            case 3:
                console.log(Colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", Colors.reset);
                cadastrarProduto();
                keyPress();
                break;

            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar Produto\n\n", Colors.reset);
                atualizarProduto();
                keyPress();
                break;

            case 5:
                console.log(Colors.fg.whitestrong, "\n\nApagar Produto\n\n", Colors.reset);
                deletarProduto();
                keyPress();
                break;

            default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);
                keyPress();
        }
    }
}

// FUNÇÕES

function cadastrarProduto(): void {

    const tipo = Input.keyInSelect(tiposProdutos, "Selecione o tipo:", { cancel: false }) + 1;
    const nome = Input.question("Digite o Nome do Produto: ");
    const preco = Input.questionFloat("Digite o Preço (R$): ");

    if (tipo === 1) {
        const estagio = Input.keyInSelect(estagiosPlanta, "Selecione o Estágio:", { cancel: false }) + 1;
        produtos.cadastrar(new ProdutoPlanta(produtos.gerarId(), tipo, nome, preco, estagio));
    } else {
        const categoria = Input.keyInSelect(categoriasJardinagem, "Selecione a Categoria:", { cancel: false }) + 1;
        const material = Input.question("Digite o Material: ");
        produtos.cadastrar(new ProdutoJardinagem(produtos.gerarId(), tipo, nome, preco, categoria, material));
    }
    console.log("\nProduto cadastrado com sucesso!");
}

function consultarPorId(): void {
    const id = Input.questionInt("\nDigite o ID do Produto: ");
    produtos.procurarPorId(id);
}

function atualizarProduto(): void {
    const id = Input.questionInt("Digite o ID do Produto: ");
    
    const produtoExistente = produtos.buscarNoArray(id);

    if (produtoExistente !== null) {
        let nome = produtoExistente.nomeProduto;
        let preco = produtoExistente.preco;
        const tipo = produtoExistente.tipoProduto;

        console.log(`Nome atual: ${nome} (Pressione ENTER para manter)`);
        nome = Input.question("Insira o novo Nome: ", { defaultInput: nome });

        console.log(`Preço atual: ${preco} (Pressione ENTER para manter)`);
        preco = Input.questionFloat("Insira o novo Preço: ", { defaultInput: preco.toString() });

        if (tipo === 1) {
            let estagio = (produtoExistente as ProdutoPlanta).estagio;
            console.log("\nSelecione o novo Estágio:");
            estagio = Input.keyInSelect(estagiosPlanta, "", { cancel: false }) + 1;
            
            produtos.atualizar(new ProdutoPlanta(id, tipo, nome, preco, estagio));
        } else {

            let categoria = (produtoExistente as ProdutoJardinagem).categoria;
            let material = (produtoExistente as ProdutoJardinagem).material;

            console.log("\nSelecione a nova Categoria:");
            categoria = Input.keyInSelect(categoriasJardinagem, "", { cancel: false }) + 1;
            
            console.log(`Material atual: ${material}`);
            material = Input.question("Digite o novo Material: ", { defaultInput: material });

            produtos.atualizar(new ProdutoJardinagem(id, tipo, nome, preco, categoria, material));
        }
        console.log("\nProduto atualizado com sucesso!");
    } else {
        console.log(Colors.fg.red, `\nO produto ID: ${id} não foi encontrado!`, Colors.reset);
    }
}

function deletarProduto(): void {
    const id = Input.questionInt("\nDigite o ID do Produto que deseja apagar: ");
    const produto = produtos.buscarNoArray(id);

    if (produto !== null) {
        const confirma = Input.keyInYNStrict(`Tem certeza que deseja apagar o produto ${produto.nomeProduto}? `);
        if (confirma) produtos.deletar(id);
    } else {
        console.log(Colors.fg.red, "\nProduto não encontrado!", Colors.reset);
    }
}

export function sobre(): void {
    console.log(Colors.fg.magentastrong, `
╔═══════════════════════════════════════════════════════════╗
║   Projeto desenvolvido por: Sofia Sabrina Silva           ║
║   GitHub: github.com/frsofitware                          ║
╚═══════════════════════════════════════════════════════════╝`, Colors.reset);
}
function criarProdutosTeste(): void {
    
    produtos.cadastrar(new ProdutoPlanta(produtos.gerarId(), 1, "Lírio de Midgar", 50.00, 5));
    produtos.cadastrar(new ProdutoPlanta(produtos.gerarId(), 1, "Muda de Nibelheim", 35.50, 2));

    produtos.cadastrar(new ProdutoJardinagem(produtos.gerarId(), 2, "Vaso de Cerâmica Antigo", 120.00, 2, "Porcelana"));
    produtos.cadastrar(new ProdutoJardinagem(produtos.gerarId(), 2, "Pá de Mithril", 85.00, 1, "Aço Reforçado"));
    produtos.cadastrar(new ProdutoJardinagem(produtos.gerarId(), 2, "Fertilizante Mako", 45.90, 3, "Orgânico"));

}

function keyPress(): void {
    console.log(Colors.reset, "\nPressione enter para continuar...");
    Input.prompt();
}

main();