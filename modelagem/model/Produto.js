export class Produto {
    constructor(nome, preco, estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    atualizarEstoque(novoEstoque) {
        this.estoque = novoEstoque;
        console.log(`Estoque do produto ${this.nome} atualizado para: ${this.estoque}`);
    }
}