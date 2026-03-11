// Importando as classes dos seus respectivos arquivos
import { Cliente } from './Cliente.js';
import { Pedido } from './Pedido.js';
import { Produto } from './Produto.js';

// 1. Criando os objetos (Instanciação)
const meuCliente = new Cliente("Mariana Souza", "mariana@email.com");
const meuProduto = new Produto("Monitor UltraWide", 1200.00, 10);
const meuPedido = new Pedido(2024001);

// 2. Fazendo-os interagir
console.log("--- Iniciando Operação de E-commerce ---");

// Adicionando o produto ao pedido (simulando a lógica de itens)
meuPedido.itens.push({ 
    nome: meuProduto.nome, 
    preco: meuProduto.preco, 
    quantidade: 1 
});

// Calculando o total
const total = meuPedido.calcularTotal();
console.log(`Valor total calculado: R$ ${total}`);

// Cliente realiza o pedido
meuCliente.fazerPedido(meuPedido);

// Atualizando estoque do produto após a venda
meuProduto.atualizarEstoque(9); 

// Alterando o status do processo
meuPedido.alterarStatus("Pagamento Confirmado ");
meuPedido.alterarStatus("Em rota de entrega \u{1F69A}");