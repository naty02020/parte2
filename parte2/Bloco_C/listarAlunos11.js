const fs = require("fs/promises");

async function listarAlunos() {
    try {
        const dados = await fs.readFile("./dados/alunos.json", "utf8");
        const alunos = JSON.parse(dados);

        let aprovados = 0;
        let reprovados = 0;

        alunos.forEach(aluno => {
            const situacao = aluno.nota >= 6 ? "Aprovado" : "Reprovado";

            if (aluno.nota >= 6) {
                aprovados++;
            } else {
                reprovados++;
            }

            console.log(
                `[${aluno.id}] ${aluno.nome} | Nota: ${aluno.nota} | ${situacao} | Turma: ${aluno.turma}`
            );
        });

        console.log(
            `\nTotal: ${alunos.length} alunos | Aprovados: ${aprovados} | Reprovados: ${reprovados}`
        );

    } catch (erro) {
        console.log("Erro:", erro.message);
    }
}

listarAlunos();