const API_URL = "http://127.0.0.1:5000/produtos";
const listaProdutos = document.getElementById("lista-produtos");
const formProduto = document.getElementById("form-produto");

async function carregarProdutos() {
  try {
    const resposta = await fetch(API_URL);
    const produtos = await resposta.json();

    listaProdutos.innerHTML = "";
    produtos.forEach((item) => {
      const card = document.createElement("article");
      card.className = "produto-card";
      card.innerHTML = `
        <h3>${item.nome}</h3>
        <p>Categoria: ${item.categoria}</p>
        <p>Preço: R$ ${item.preco.toFixed(2)}</p>
        <p>Estoque: ${item.quantidade} un.</p>
      `;
      listaProdutos.appendChild(card);
    });
  } catch (erro) {
    listaProdutos.innerHTML = "<p>Erro ao conectar com o servidor Python.</p>";
  }
}

formProduto.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const novoProduto = {
    nome: document.getElementById("nome").value,
    categoria: document.getElementById("categoria").value,
    preco: parseFloat(document.getElementById("preco").value),
    quantidade: parseInt(document.getElementById("quantidade").value, 10)
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(novoProduto)
  });

  formProduto.reset();
  carregarProdutos();
});

carregarProdutos();