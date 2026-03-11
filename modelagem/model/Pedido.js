export class Pedido {
    constructor(numeroPedido) {
        this.numeroPedido = numeroPedido;
        this.valorTotal = 0;
        this.status = "Pendente";
        this.itens = []; // Para armazenar os produtos do pedido
    }

    calcularTotal() {
        this.valorTotal = this.itens.reduce((total, item) => total + (item.preco * item.quantidade), 0);
        return this.valorTotal;
    }

    alterarStatus(novoStatus) {
        this.status = novoStatus;
        console.log(`O status do pedido ${this.numeroPedido} foi alterado para: ${this.status}`);
    }
}