const prompt = require("prompt-sync")();

let hamburgueria = [];

function exibirMenu() {

    console.log("\n---==| MENU DA HAMBURGUERIA |==---");
    console.log("\n1 - Adicionar");
    console.log("2 - Listar");
    console.log("3 - Atualizar");
    console.log("4 - Deletar");
    console.log("5 - Sair");

}

// FUNÇÃO PARA ADICIONAR
function adicionarHamburger() {

    const nome = prompt("Nome do hambúrger: ");

    const preco = prompt("Preço do hambúrger: ");
    hamburgueria.push({ nome, preco });

    console.log("Hambúrger adicionado com sucesso!");

}

adicionarHamburger();


//exibirMenu();