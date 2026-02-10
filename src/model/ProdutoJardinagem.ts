import { Colors } from "../util/Colors";
import { Produto } from  "./Produto"

export class ProdutoJardinagem extends Produto {

    private _categoria: number;
    private _material: string;

 	constructor(id: number, tipoProduto: number, nomeProduto: string, preco: number, categoria: number, material: string) {
        
        super(id, tipoProduto,  nomeProduto, preco);
		this._categoria = categoria;
        this._material = material;
    }


	public get categoria(): number {
		return this._categoria;
	}


	public get material(): string {
		return this._material;
	}


	public set categoria(value: number) {
		this._categoria = value;
	}


	public set material(value: string) {
		this._material = value;
	}

// MÉTODOS AUXILIARES

    public visualizar(): void{

        super.visualizar();

        let categoriaJardinagem: string ="";

        switch(this._categoria){

            case 1:
                categoriaJardinagem = "Ferramentas";
            break

            case 2:
                categoriaJardinagem = "Recipientes";

            break
            
            case 3:
                categoriaJardinagem = "Insumos";

            break

            case 4:
                categoriaJardinagem = "Acessórios";

            break

            default:
                categoriaJardinagem = "Tipo Inválido.";

        }

        console.log(Colors.fg.yellowstrong, `Categoria: ${categoriaJardinagem} | Material: ${this._material}`);
    }   

}
