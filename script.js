// B.1. Base de dados JSON
const data = {
    produtos: [
        { id: 1, nome: "Scarpin Retrô Mix", preco: 489.90, categoria: "Saltos", imagem: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", descricao: "Couro legítimo com retalhos coloridos.", emEstoque: true },
        { id: 2, nome: "Sandália Geométrica", preco: 420.00, categoria: "Sandálias", imagem: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400", descricao: "Salto bloco com design exclusivo.", emEstoque: true },
        { id: 3, nome: "Bota Patchwork", preco: 590.00, categoria: "Botas", imagem: "https://images.unsplash.com/photo-1603487759148-a3bc1ee62c4f?w=400", descricao: "Mix de texturas e cores vibrantes.", emEstoque: false },
        { id: 4, nome: "Mule Arlequim", preco: 350.00, categoria: "Mules", imagem: "https://images.unsplash.com/photo-1596702994230-a850e57b0219?w=400", descricao: "Conforto artesanal para o dia a dia.", emEstoque: true },
        { id: 5, nome: "Plataforma Bauhaus", preco: 510.00, categoria: "Saltos", imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", descricao: "Inspirado em formas arquitetônicas.", emEstoque: true },
        { id: 6, nome: "Anabela Tropical", preco: 380.00, categoria: "Sandálias", imagem: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400", descricao: "Feito à mão com fibras naturais.", emEstoque: true },
        { id: 7, nome: "Oxford Color Block", preco: 460.00, categoria: "Sapatos", imagem: "https://images.unsplash.com/photo-1591117207239-788ec8deeee1?w=400", descricao: "Estilo clássico com cores modernas.", emEstoque: true },
        { id: 8, nome: "Sandália Cordel", preco: 430.00, categoria: "Sandálias", imagem: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=400", descricao: "Gravuras em couro feitas manualmente.", emEstoque: true }
    ]
};

// B.2. Seleção de elementos
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("details-content");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.getElementById("btnRender");

// B.3. Funções obrigatórias
function formatPrice(preco) {
    return preco.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' });
}

function createProductCard(produto) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", produto.id);
    
    // Ajuste via style (Exigência B.3)
    card.style.borderBottomWidth = "8px";

    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p><strong>${formatPrice(produto.preco)}</strong></p>
        <p><small>${produto.categoria}</small></p>
        <button class="view-details">Ver detalhes</button>
        <button class="highlight-btn">Destacar</button>
    `;

    // Eventos de clique nos botões do card (B.4)
    card.querySelector(".view-details").addEventListener("click", () => showProductDetails(produto));
    card.querySelector(".highlight-btn").addEventListener("click", () => card.classList.toggle("highlight"));

    return card;
}

function renderProducts(produtosParaExibir) {
    productList.innerHTML = ""; // Limpa a lista (B.3)
    produtosParaExibir.forEach(p => {
        const card = createProductCard(p);
        productList.appendChild(card); // Adiciona card (B.3)
    });

    // B.5 Uso de querySelectorAll (Obrigatório)
    const todosOsCards = document.querySelectorAll(".card");
    console.log("--- Log de IDs dos Cards Atuais ---");
    todosOsCards.forEach(c => console.log("ID do Produto:", c.getAttribute("data-id")));
}

function renderCategories() {
    const categorias = ["Todas", ...new Set(data.produtos.map(p => p.categoria))];
    categorySelect.innerHTML = categorias.map(c => `<option value="${c}">${c}</option>`).join("");
}

function showProductDetails(produto) {
    // Uso de innerHTML para preencher detalhes (B.3)
    productDetails.innerHTML = `
        <h4>${produto.nome}</h4>
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Estoque:</strong> ${produto.emEstoque ? "Em estoque" : "Indisponível"}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
    `;
}

function filterProducts() {
    const textoBusca = searchInput.value.toLowerCase();
    const categoriaSelecionada = categorySelect.value;

    const filtrados = data.produtos.filter(p => {
        const bateNome = p.nome.toLowerCase().includes(textoBusca);
        const bateCategoria = (categoriaSelecionada === "Todas" || p.categoria === categoriaSelecionada);
        return bateNome && bateCategoria;
    });

    renderProducts(filtrados);
}

// Registro de Eventos (B.4)
searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);
btnRender.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "Todas";
    renderProducts(data.produtos);
});

// Inicialização da página
renderCategories();
renderProducts(data.produtos);