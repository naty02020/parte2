function converterData(texto) {

    return texto.replace(
        /(\d{2})\/(\d{2})\/(\d{4})/g,
        "$3-$2-$1"
    );
}
console.log(converterData("Nascimento: 15/06/2008"));

console.log(
    converterData("Inicio: 01/03/2026 e Termino: 30/06/2026")
);

console.log(converterData("Nenhuma data aqui."));
