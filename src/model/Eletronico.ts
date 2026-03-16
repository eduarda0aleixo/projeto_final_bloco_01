import { Produto } from "./Produto";

export class Eletronico extends Produto {
    private _marca: string;
    private _modelo: string;
    private _voltagem: string;
    private _garantiaMeses: number;

    constructor( id: number, nome: string, preco: number, estoque: number, marca: string, modelo: string, voltagem: string, garantiaMeses: number){ 
    super(id, nome, preco, estoque );
    this._marca = marca;
    this._modelo = modelo;
    this._voltagem = voltagem;
    this._garantiaMeses = garantiaMeses;
    }

    public get marca(): string {
        return this._marca;
    }

    public set marca(marca: string) {
        this._marca = marca;
    }

    public get modelo(): string {
        return this._modelo;
    }

    public set modelo(modelo: string) {
        this._modelo = modelo;
    }

    public get voltagem(): string {
        return this._voltagem;
    }

    public set voltagem(voltagem: string) {
        this._voltagem = voltagem;
    }

    public get garantiaMeses(): number {
        return this._garantiaMeses;
    }

    public set garantiaMeses(garantiaMeses: number) {
        this._garantiaMeses = garantiaMeses;
    }

    public visualizar(): void {
        super.visualizar(); 
        console.log(`Marca: ${this._marca}`);
        console.log(`Modelo: ${this._modelo}`);
        console.log(`Voltagem: ${this._voltagem}`);
        console.log(`Garantia: ${this._garantiaMeses} meses`);
        console.log(`Categoria: Eletrônico\n`);
    }

}