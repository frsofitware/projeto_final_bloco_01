import { Colors } from "../util/Colors"
import { Produto } from  "./Produto"

export class ProdutoPlanta extends Produto {

    private _estagio: number;


	constructor(id: number, tipoProduto: number, nomeProduto: string, preco: number, estagio: number) {
        super(id, tipoProduto,  nomeProduto, preco);
		this._estagio = estagio;
	}


	public get estagio(): number {
		return this._estagio;
	}


	public set estagio(value: number) {
		this._estagio = value;
	}

// MÉTODOS AUXILIARES

    public visualizar(): void{

        super.visualizar();

        let estagioPlanta: string ="";

        switch(this._estagio){

            case 1:
                estagioPlanta = "Semente";
            break

            case 2:
                estagioPlanta = "Muda";

            break
            
            case 3:
                estagioPlanta = "Em Botão";

            break

            case 4:
                estagioPlanta = "Em Flor";

            break

            default:
                estagioPlanta = "Tipo Inválido.";

        }

        console.log(Colors.fg.yellowstrong, `Estágio da Planta: ${estagioPlanta}`);
    }   
}