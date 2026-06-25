class CadastroError extends Error {
    constructor(errosCampos) {
        super("Cadastro invalido.");
        this.name = "CadastroError";
        this.errosCampos = errosCampos;
    }
}

function validarCadastro(dados) {

    let erros = [];

    if (!dados.nome || dados.nome.length < 3) {
        erros.push({
            campo: "nome",
            mensagem: "Nome deve possuir no minimo 3 caracteres."
        });
    }

    if (
        !dados.email ||
        !dados.email.includes("@") ||
        !dados.email.includes(".")
    ) {
        erros.push({
            campo: "email",
            mensagem: "E-mail invalido."
        });
    }

    if (
        dados.idade === undefined ||
        typeof dados.idade !== "number" ||
        dados.idade < 14 ||
        dados.idade > 100
    ) {
        erros.push({
            campo: "idade",
            mensagem: "Idade deve estar entre 14 e 100 anos."
        });
    }

    if (erros.length > 0) {
        throw new CadastroError(erros);
    }

    return true;
}

try {

    validarCadastro({
        nome: "Jo",
        email: "invalido",
        idade: 10
    });

} catch (erro) {

    if (erro instanceof CadastroError) {

        console.log("Erros encontrados:");

        erro.errosCampos.forEach(e => {
            console.log(`[${e.campo}] ${e.mensagem}`);
        });

    }

}

try {

    const ok = validarCadastro({
        nome: "Carlos",
        email: "carlos@ifms.edu.br",
        idade: 17
    });

    console.log("Cadastro valido:", ok);

} catch (erro) {
    console.log(erro.message);
}