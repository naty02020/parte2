const fs = require("fs/promises");

const ARQUIVO = "./dados/produtos.json";

async function lerProdutos() {

    const dados = await fs.readFile(ARQUIVO, "utf8");
    return JSON.parse(dados);

}

async function salvarProdutos(produtos) {

    await fs.writeFile(
        ARQUIVO,
        JSON.stringify(produtos, null, 2)
    );

}

async function listarProdutos() {

    const produtos = await lerProdutos();

    produtos.forEach(produto => {

        console.log(
            `[${produto.id}] ${produto.nome} - R$ ${produto.preco.toFixed(2)} | Categoria: ${produto.categoria}`
        );

    });

}

async function adicionarProduto(nome, preco, categoria) {

    const produtos = await lerProdutos();

    const novoId =
        produtos.length > 0
            ? Math.max(...produtos.map(p => p.id)) + 1
            : 1;

    produtos.push({
        id: novoId,
        nome,
        preco,
        categoria
    });

    await salvarProdutos(produtos);

}

async function buscarPorCategoria(categoria) {

    const produtos = await lerProdutos();

    const encontrados = produtos.filter(
        produto => produto.categoria === categoria
    );

    encontrados.forEach(produto => {

        console.log(`${produto.nome} - R$ ${produto.preco}`);

    });

    const media =
        encontrados.reduce((soma, p) => soma + p.preco, 0) /
        encontrados.length;

    console.log(`Total de itens: ${encontrados.length}`);
    console.log(`Valor medio: R$ ${media.toFixed(2)}`);

}

async function removerProduto(id) {

    const produtos = await lerProdutos();

    const indice = produtos.findIndex(produto => produto.id === id);

    if (indice === -1) {
        throw new Error("Produto nao encontrado.");
    }

    produtos.splice(indice, 1);

    await salvarProdutos(produtos);

}

async function main() {

    console.log("=== LISTAGEM INICIAL ===");
    await listarProdutos();

    console.log("\n=== ADICIONANDO PRODUTOS ===");
    await adicionarProduto("Headset", 299.90, "Perifericos");
    await adicionarProduto("Webcam", 199.00, "Perifericos");

    console.log("\n=== LISTAGEM ATUALIZADA ===");
    await listarProdutos();

    console.log("\n=== PERIFeRICOS ===");
    await buscarPorCategoria("Perifericos");

    console.log("\n=== REMOVENDO PRODUTO ID 2 ===");
    await removerProduto(2);

    await listarProdutos();

}

main();