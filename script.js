// Troca de páginas
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach(tab => {
    tab.onclick = () => {
        tabs.forEach(t => t.classList.remove("active"));
        pages.forEach(p => p.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.page).classList.add("active");
    };
});

// Produtos
const lanches = [
    { nome: "X-Burguer", preco: 10, img: "fotos/xburguer.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo" },
    { nome: "X-Salada", preco: 13, img: "fotos/xsalada.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo + alface + tomate" },
    { nome: "X-Frango", preco: 15, img: "fotos/xfrango.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo + alface + tomate + frango" },
    { nome: "X-Bacon", preco: 15, img: "fotos/xbacon.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo + alface + tomate + bacon" },
    { nome: "X-Egg", preco: 15, img: "fotos/xegg.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo + alface + tomate + ovo" },
    { nome: "X-Calabresa", preco: 15, img: "fotos/xcalabresa.png", desc: "Pão + maionese + milho + hambúrguer + presunto + queijo + alface + tomate + calabresa" },
    { nome: "X-Tudo", preco: 20, img: "fotos/xtudo.png", desc: "Tudo dentro + batata palha" }
];

const bebidas = [
    { nome: "Coca-Cola Lata", preco: 6, img: "fotos/coca.png" },
    { nome: "Guaraná Lata", preco: 5, img: "fotos/guarana.png" }
];

// Listagem automática
function render(list, container) {
    const div = document.getElementById(container);
    list.forEach(item => {
        div.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <h3>${item.nome}</h3>
            <p>${item.desc || ""}</p>
            <p class="price">R$ ${item.preco.toFixed(2)}</p>

            <div class="btns">
                <button class="btn" onclick='addToCart("${item.nome}", ${item.preco})'>Carrinho</button>
                <button class="btn">Comprar</button>
            </div>
        </div>
        `;
    });
}

render(lanches, "lanches-list");
render(bebidas, "bebidas-list");

// Carrinho
let cart = [];
const cartBox = document.getElementById("carrinho");

document.getElementById("cart-btn").onclick = () => {
    cartBox.classList.add("show");
};
document.getElementById("close-cart").onclick = () => {
    cartBox.classList.remove("show");
};

function addToCart(nome, preco) {
    cart.push({ nome, preco });
    updateCart();
}

function updateCart() {
    const box = document.getElementById("cart-items");
    box.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.preco;
        box.innerHTML += `<p>${item.nome} — R$ ${item.preco.toFixed(2)}</p>`;
    });

    document.getElementById("cart-total").innerText = total.toFixed(2);
}
