const fs = require("fs/promises");

async function atualizarNota(id, novaNota) {

    const dados = await fs.readFile("./dados/alunos.json", "utf8");
    const alunos = JSON.parse(dados);

    const aluno = alunos.find(a => a.id === id);

    if (!aluno) {
        throw new Error("Aluno nao encontrado.");
    }

    if (novaNota < 0 || novaNota > 10) {
        throw new RangeError("Nota deve estar entre 0 e 10.");
    }

    const notaAntiga = aluno.nota;
    aluno.nota = novaNota;

    await fs.writeFile(
        "./dados/alunos.json",
        JSON.stringify(alunos, null, 2)
    );

    console.log(
        `Nota do aluno "${aluno.nome}" atualizada: ${notaAntiga} → ${novaNota}`
    );

}

async function main() {

    try {

        await atualizarNota(3, 6.5);
        await atualizarNota(99, 8);

    } catch (erro) {

        console.log("Erro:", erro.message);

    }

    try {

        await atualizarNota(1, 15);

    } catch (erro) {

        console.log("Erro:", erro.message);

    }

}

main();