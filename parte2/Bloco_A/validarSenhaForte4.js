function validarSenhaForte(senha) {

    const erros = [];

    if (senha.length < 8) {
        erros.push("Muito curta");
    }

    if (!/[A-Z]/.test(senha)) {
        erros.push("Sem letra mainuscula");
    }

    if (!/[a-z]/.test(senha)) {
        erros.push("Sem letra minuscula");
    }

    if (!/\d/.test(senha)) {
        erros.push("Sem digito");
    }

    if (!/[!@#$%^&*]/.test(senha)) {
        erros.push("Sem caractere especial");
    }

    return {
        valida: erros.length === 0,
        erros: erros
    };
}

console.log(validarSenhaForte("Ifms@2026"));

console.log(validarSenhaForte("ifms2026"));

console.log(validarSenhaForte("IFMS"));
