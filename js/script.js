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
