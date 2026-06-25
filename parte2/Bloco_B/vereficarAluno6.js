function verificarAluno(turma, indice) {
    try {
        const nome = turma[indice].nome.toUpperCase();
        console.log(`Aluno encontrado: ${nome}`);
    } catch (erro) {
        console.log("Erro: Nao foi possivel encontrar o aluno informado.");
    } finally {
        console.log("Verificacao concluida.");
    }
}

const turma = [
    { nome: "Carlos" },
    { nome: "Ana" }
];

verificarAluno(turma, 0);
verificarAluno(turma, 5);