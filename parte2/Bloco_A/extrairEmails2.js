function extrairEmails(texto) {
    const regex = /\b[\w.-]+@[\w.-]+\.\w+\b/g;

    return texto.match(regex) || [];
}

const texto1 = "Contate: joao@ifms.edu.br ou maria.silva@gmail.com para mais info.";
console.log(extrairEmails(texto1));

const texto2 = "Nenhum e-mail aqui.";
console.log(extrairEmails(texto2));
