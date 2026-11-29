/*
  Planejamento
  Tema: catálogo de roupas fitness da UpBella.
  Entrada: lista de produtos com nome, categoria e preço.
  Processamento: classificar cada produto pelo preço e pela categoria e somar os preços.
  Saída: mostrar a classificação e o resumo no console.
*/

// lista de produtos
const produtos = [
    { nome: "Top Confort com zíper", categoria: "top", preco: 80 },
    { nome: "Short bolso Sarados", categoria: "short", preco: 90 },
    { nome: "Calça bolso Sarados", categoria: "calça", preco: 120 },
    { nome: "Macaquinho Maratona Sarados", categoria: "macaquinho", preco: 160 },
    { nome: "Pochete", categoria: "acessório", preco: 35 }
];

let total = 0;

// for...of: passa por cada produto da lista
for (const produto of produtos) {
    // if / else if / else: classifica pelo preço
    let faixa;
    if (produto.preco < 50) {
        faixa = "barato";
    } else if (produto.preco <= 100) {
        faixa = "médio";
    } else {
        faixa = "caro";
    }

    // switch: classifica pela categoria
    let tipo;
    switch (produto.categoria) {
        case "top":
            tipo = "parte de cima";
            break;
        case "short":
        case "calça":
            tipo = "parte de baixo";
            break;
        case "macaquinho":
            tipo = "peça inteira";
            break;
        default:
            tipo = "acessório";
    }

    console.log(produto.nome + " - " + faixa + " - " + tipo);

    // acumulador: soma os preços
    total = total + produto.preco;
}

// while: conta quantos produtos custam até R$ 100
let i = 0;
let ateCem = 0;
while (i < produtos.length) {
    if (produtos[i].preco <= 100) {
        ateCem = ateCem + 1;
    }
    i = i + 1;
}

// resumo
console.log("Total de produtos: " + produtos.length);
console.log("Soma dos preços: R$ " + total);
console.log("Produtos até R$ 100: " + ateCem);

// ===== Aula 11: funções e DOM =====

// função que calcula: soma os preços da lista
function calcularTotal(lista) {
    // soma só existe dentro desta função (escopo local)
    const soma = lista.reduce((acumulado, produto) => acumulado + Number(produto.preco), 0);
    return soma;
}

// função que formata: 80 vira "R$ 80,00"
function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

// função que desenha os cards na tela
function mostrarProdutos(lista) {
    const ul = document.getElementById("lista-produtos");
    ul.textContent = "";

    for (const produto of lista) {
        const li = document.createElement("li");
        li.classList.add("produto");
        li.dataset.nome = produto.nome;

        // produto acima de R$ 100 ganha destaque
        if (produto.preco > 100) {
            li.classList.add("destaque");
        }

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const preco = document.createElement("p");
        preco.textContent = formatarPreco(produto.preco);

        li.appendChild(nome);
        li.appendChild(preco);
        ul.appendChild(li);
    }
}

// map: cria uma lista só com os nomes
const nomes = produtos.map(produto => produto.nome);
console.log("Nomes: " + nomes.join(", "));

// ===== Aula 12: eventos =====

const busca = document.getElementById("busca");
const resumo = document.getElementById("resumo");
const escolhido = document.getElementById("escolhido");
const listaProdutos = document.getElementById("lista-produtos");

// render: redesenha a lista e o resumo
function render() {
    const texto = busca.value.toLowerCase();

    // filter: só os produtos que têm o texto da busca no nome
    const lista = produtos.filter(produto => produto.nome.toLowerCase().includes(texto));

    // filter: só os produtos até R$ 100
    const ateCemReais = lista.filter(produto => produto.preco <= 100);

    mostrarProdutos(lista);
    resumo.textContent = lista.length + " produtos - " + ateCemReais.length + " até R$ 100 - total " + formatarPreco(calcularTotal(lista));
}

// busca: roda o render a cada letra digitada
busca.addEventListener("input", render);

// delegação: um só evento na lista inteira
listaProdutos.addEventListener("click", function (event) {
    const item = event.target.closest(".produto");
    if (item) {
        escolhido.textContent = "Produto escolhido: " + item.dataset.nome;
    }
});

// botão hambúrguer: abre e fecha o menu no celular
const menuBotao = document.querySelector(".menu-botao");
const menuLista = document.getElementById("menu-lista");

menuBotao.addEventListener("click", function () {
    menuLista.classList.toggle("aberto");

    if (menuLista.classList.contains("aberto")) {
        menuBotao.setAttribute("aria-expanded", "true");
    } else {
        menuBotao.setAttribute("aria-expanded", "false");
    }
});

render();
