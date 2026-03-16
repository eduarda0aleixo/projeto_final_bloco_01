import { Produto } from "./Produto";

export class Acessorio extends Produto {
    private _cor: string;             
    private _material: string;         
    private _tipo: string;             

    constructor(id: number, nome: string, preco: number, estoque: number, cor: string, material: string, tipo: string) {
        super(id, nome, preco, estoque);
        this._cor = cor;
        this._material = material;
        this._tipo = tipo;
    }

    public get cor(): string {
        return this._cor;
    }

    public set cor(cor: string) {
        this._cor = cor;
    }

    public get material(): string {
        return this._material;
    }

    public set material(material: string) {
        this._material = material;
    }

    public get tipo(): string {
        return this._tipo;
    }

    public set tipo(tipo: string) {
        this._tipo = tipo;
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Cor: ${this._cor}`);
        console.log(`Material: ${this._material}`);
        console.log(`Tipo de Acessório: ${this._tipo}`);
        console.log(`Categoria: Acessório\n`);
    }
}