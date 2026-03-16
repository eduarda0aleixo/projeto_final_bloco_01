export abstract class Produto{

    private _id: number;
    private _nome: string;
    private _preco: number;
    private _estoque: number;

    constructor( id: number, nome: string, preco: number, estoque: number){
    this._id = id;
    this._nome = nome;
    this._preco = preco;
    this._estoque = estoque;
    }

    public get id(){
        return this._id;
    }

    public set id(id: number){
        this._id = id;
    }

    public get nome(){
        return this._nome;
    }

    public set nome(nome: string){
        this._nome = nome;
    }

    public get preco(){
        return this._preco;
    }

    public set preco(preco: number){
        this._preco = preco;
    }

    public get estoque(){
        return this._estoque;
    }

    public set estoque(estoque: number){
        this._estoque = estoque;
    }

    public visualizar (): void {
        console.log("\n\n*****************************************************");
        console.log("Lista de Produtos:");
        console.log("*****************************************************");
        console.log("ID do Produto: " + this._id);
        console.log("Nome: " + this._nome);
        console.log("Preço: " + this._preco.toFixed(2));
        console.log("Quantidade no Estoque: " + this._estoque);
    }

    public comprar (quantidade: number): boolean {
        if(quantidade <= 0){
            console.log("Quantidade inválida!");
            return false
        }

        if(this._estoque < quantidade){
            console.log("Estoque Insuficiente!");
            return false
        }

        this._estoque = this._estoque - quantidade;
        console.log(`Compra realizada com sucesso! Novo estoque de ${this._nome}: ${this._estoque}`);
        return true;
    }

    public repor (quantidade: number): void {
        if (quantidade <= 0) {
        console.log("Quantidade inválida!");
        return;
        }

        this._estoque = this._estoque + quantidade;
        console.log(`Reposição de Estoque feita com Sucesso! Novo estoque de ${this._nome}: ${this._estoque}`);
    }


}