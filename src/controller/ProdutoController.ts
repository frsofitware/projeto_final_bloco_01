import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { Colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0;

    listarTodos(): void {
        for (let produto of this.listaProdutos){
            produto.visualizar();
        }
    }
    procurarPorId(numero: number): void {
        let buscarProduto = this.buscarNoArray(numero);
        if(buscarProduto != null){
            buscarProduto.visualizar();
        }
        else {
            console.log(Colors.fg.red, `\nO Produto número ${numero} não foi encontrado!`, Colors.reset)
        }
    }
    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(Colors.fg.green,`\nO Produto número ${produto.id} foi Cadastrado com sucesso!`, Colors.reset);

    }
    atualizar(produto: Produto): void {
        let buscarProduto = this.buscarNoArray(produto.id);

        if(buscarProduto != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscarProduto)] = produto;
            console.log(Colors.fg.green, `\nO Produto número ${produto.id} foi atualizada com sucesso!`, Colors.reset);
        }

        else{
            console.log(Colors.fg.red, `\nO Produto número ${produto.id} não foi encontrado!`, Colors.reset)
        }
    }
    deletar(numero: number): void {
        let buscarProduto = this.buscarNoArray(numero);

        if(buscarProduto != null){
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscarProduto), 1);
            console.log(Colors.fg.green, `\nO Produto de ID ${numero} foi apagado com sucesso!`, Colors.reset);
        }
        else {
            console.log(Colors.fg.red, `\nO Produto de número ${numero} não foi encontrado!`, Colors.reset);
        }

    }

// MÉTODOS AUXILIARES

public gerarId(): number {
    return ++ this.id;
}

public buscarNoArray(numero: number): Produto | null {
    for(let produto of this.listaProdutos){
        if(produto.id === numero)
            return produto;
    }

    return null;
}
    
}