class SaldoInsuficienteError extends Error {
    constructor(saldoDisponivel, valorSolicitado) {
        super("Saldo insuficiente para realizar o saque.");
        this.name = "SaldoInsuficienteError";
        this.saldoDisponivel = saldoDisponivel;
        this.valorSolicitado = valorSolicitado;
    }
}

function sacar(conta, valor) {
    if (conta.saldo < valor) {
        throw new SaldoInsuficienteError(conta.saldo, valor);
    }

    conta.saldo -= valor;
    return conta.saldo;
}

const conta = {
    titular: "Maria",
    saldo: 500
};

try {
    console.log("Novo saldo:", sacar(conta, 200));

    sacar(conta, 1000);

} catch (erro) {

    if (erro instanceof SaldoInsuficienteError) {
        console.log(`Erro: ${erro.message}`);
        console.log(`Disponivel: R$ ${erro.saldoDisponivel}`);
        console.log(`Solicitado: R$ ${erro.valorSolicitado}`);
    }

}