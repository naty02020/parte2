const fs = require("fs/promises");

async function buscarPorNome(termo) {

    const dados = await fs.readFile("./dados/alunos.json", "utf8");
    const alunos = JSON.parse(dados);

    const encontrados = alunos.filter(aluno =>
        aluno.nome.toLowerCase().includes(termo.toLowerCase())
    );

    if (encontrados.length === 0) {
        console.log(`Nenhum aluno encontrado para "${termo}".`);
        return;
    }

    encontrados.forEach(aluno => {
        console.log(`${aluno.id} - ${aluno.nome} (${aluno.turma})`);
    });

}

async function filtrarPorTurma(turma) {

    const dados = await fs.readFile("./dados/alunos.json", "utf8");
    const alunos = JSON.parse(dados);

    const turmaFiltrada = alunos.filter(aluno => aluno.turma === turma);

    turmaFiltrada.forEach(aluno => {
        console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
    });

    const media =
        turmaFiltrada.reduce((soma, aluno) => soma + aluno.nota, 0) /
        turmaFiltrada.length;

    console.log(`Média da turma: ${media.toFixed(2)}`);

}

async function main() {
    await buscarPorNome("ana");

    console.log("----------------");

    await filtrarPorTurma("INFO03B");
}

main();