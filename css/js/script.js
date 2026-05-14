let carrinho = [];

function carregarVitrine() {
    const vitrine = document.getElementById('vitrine');
    // ... (mesma lógica de mapeamento anterior, mas mude o botão para:)
    // <button class="btn-adicionar" onclick="adicionarAoCarrinho('${item.nome}', ${parseFloat(item.preco.replace('R$ ', '').replace(',', '.'))})">Adicionar ao Carrinho</button>
}

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
    if (!document.getElementById('carrinho-sidebar').classList.contains('active')) {
        toggleCarrinho();
    }
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('carrinho-itens');
    const totalElem = document.getElementById('cart-total');
    const contador = document.querySelector('.cart-count');
    
    lista.innerHTML = carrinho.map((item, index) => `
        <div class="cart-item">
            <div>
                <p><strong>${item.nome}</strong></p>
                <p>R$ ${item.preco.toFixed(2)}</p>
            </div>
            <button onclick="removerDoCarrinho(${index})" style="color:red; border:none; background:none; cursor:pointer">X</button>
        </div>
    `).join('');

    const total = carrinho.reduce((sum, item) => sum + item.preco, 0);
    totalElem.innerText = `R$ ${total.toFixed(2)}`;
    contador.innerText = carrinho.length;
}

function toggleCarrinho() {
    document.getElementById('carrinho-sidebar').classList.toggle('active');
}

function abrirPedidoFinal() {
    if (carrinho.length === 0) return alert("Seu carrinho está vazio!");
    const itensNomes = carrinho.map(i => i.nome).join(', ');
    abrirPedido(itensNomes, document.getElementById('cart-total').innerText);
}