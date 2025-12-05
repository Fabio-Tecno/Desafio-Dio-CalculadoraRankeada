const prompt = require ("prompt-sync")();

const nome = prompt("Digite o nome do heroi ")

function calcularSaldoVitorias(vitoria, derrota){
    const entradaVitoria = prompt("Digite a quantidade de vitorias ")
    vitoria = Number(entradaVitoria)
    const entradaDerrota = prompt("Digite a quantidade de derrotas ")
    derrota = Number(entradaDerrota)
    return vitoria - derrota
}

const saldoVitoria = calcularSaldoVitorias()

if(saldoVitoria < 0){
    console.log("O saldo não pode ser menor que zero")
    process.exit()
}
    
let nivel = ""

    if(saldoVitoria < 10){
        nivel = "Ferro"
    }
    else if((saldoVitoria >= 11) && (saldoVitoria <= 20)){
        nivel = "Bronze"
    }
     else if((saldoVitoria >= 21) && (saldoVitoria <= 50)){
        nivel = "Prata"
    }
     else if((saldoVitoria >= 51) && (saldoVitoria <= 80)){
        nivel = "Ouro"
    }
     else if((saldoVitoria >= 81) && (saldoVitoria <= 90)){
        nivel = "Diamante"
    }
     else if((saldoVitoria >= 91) && (saldoVitoria <= 100)){
        nivel = "Lendário"
    }
     else {
        nivel = "Imortal"
     }

     console.log(`O heroi de nome ${nome} tem ${saldoVitoria} vitórias e está no nivel ${nivel}`)