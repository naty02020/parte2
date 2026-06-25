class RecursoSimulado {

    constructor(nome) {
        this.nome = nome;
        this.aberto = false;
    }

    abrir() {
        this.aberto = true;
        console.log(`[Recurso] "${this.nome}" aberto.`);
    }

    processar() {

        if (this.nome.includes("invalido")) {
            throw new Error(`Arquivo "${this.nome}" corrompido.`);
        }

        console.log(`[Recurso] "${this.nome}" processado com sucesso.`);

        return `dados de ${this.nome}`;
    }

    fechar() {
        this.aberto = false;
        console.log(`[Recurso] "${this.nome}" fechado.`);
    }

}

function processarArquivoSimulado(nomeArquivo) {

    const recurso = new RecursoSimulado(nomeArquivo);

    try {

        recurso.abrir();

        const dados = recurso.processar();

        return dados;

    } catch (erro) {

        console.log("Erro:", erro.message);

        return null;

    } finally {

        recurso.fechar();

    }

}

console.log("Resultado:", processarArquivoSimulado("relatorio.txt"));

console.log("---");

console.log("Resultado:", processarArquivoSimulado("arquivo-invalido.txt"));