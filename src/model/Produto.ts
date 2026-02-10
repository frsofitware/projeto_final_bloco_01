import { Colors } from "../util/Colors";

export abstract class Produto {

    private _id: number;
    private _tipoProduto: number;
    private _nomeProduto: string;
    private _preco: number;


	constructor(id: number, tipoProduto: number, nomeProduto: string, preco: number) {
		this._id = id;
        this._tipoProduto = tipoProduto;
		this._nomeProduto = nomeProduto;
		this._preco = preco;
	}


    public get id(): number {
		return this._id;
	}

	public get tipoProduto(): number {
		return this._tipoProduto;
	}


	public get nomeProduto(): string {
		return this._nomeProduto;
	}


	public get preco(): number {
		return this._preco;
	}


    public set id(value: number) {
		this._id = value;
	}


	public set tipoProduto(value: number) {
		this._tipoProduto = value;
	}


	public set nomeProduto(value: string) {
		this._nomeProduto = value;
	}


	public set preco(value: number) {
		this._preco = value;
	}

// MÉTODOS AUXILIARES

    public visualizar(): void{

        let tipo: string ="";

        switch(this._tipoProduto){

            case 1:
                tipo = "Produto Planta";
            break

            case 2:
                tipo = "Produto de Jardinagem";
            break

            default:
                tipo = "Tipo Inválido.";

        }

        console.log(Colors.fg.magenta, "\n╔═══════════════════════════════════════════════════╗");
        console.log("║              INFORMAÇÕES DO PRODUTO               ║");
        console.log("═════════════════════════════════════════════════════", Colors.reset);
        console.log(`ID: ${this._id}`);
        console.log(`Tipo: ${tipo}`);
        console.log(`Nome do Produto: ${this._nomeProduto}`);
        console.log(`Preço: ${this._preco.toFixed(2)}`);  
    }   
}