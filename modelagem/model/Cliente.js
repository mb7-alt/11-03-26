export class Cliente {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }

    fazerPedido(pedido) {
        console.log(`Cliente ${this.nome} está realizando o pedido nº ${pedido.numeroPedido}`);
        // Aqui o pedido seria processado
    }
}

