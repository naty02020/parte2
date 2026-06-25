function mascaraCPF(texto) {
    return texto.replace(
        /\d{3}\.\d{3}\.\d{3}-(\d{2})/g,
        "***.***.***-$1"
    );
}

console.log(mascaraCPF("CPF do cliente: 123.456.789-09"));

console.log(
    mascaraCPF("Joao: 111.222.333-44 e Ana: 555.666.777-88")
);