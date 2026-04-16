const players = [
    {
        NOME: 'MARIO',
        VELOCIDADE: 4,
        MANOBRABILIDADE: 3,
        PODER: 3,
        PONTOS: 0

    }, {
        NOME: 'BOWSER',
        VELOCIDADE: 5,
        MANOBRABILIDADE: 2,
        PODER: 5,
        PONTOS: 0

    }, {
        NOME: 'PEACH',
        VELOCIDADE: 3,
        MANOBRABILIDADE: 4,
        PODER: 2,
        PONTOS: 0

    }, {
        NOME: 'LUIGI',
        VELOCIDADE: 3,
        MANOBRABILIDADE: 4,
        PODER: 4,
        PONTOS: 0

    }, {
        NOME: 'YOSHI',
        VELOCIDADE: 2,
        MANOBRABILIDADE: 4,
        PODER: 3,
        PONTOS: 0

    }, {
        NOME: 'DONKEY KONG',
        VELOCIDADE: 2,
        MANOBRABILIDADE: 2,
        PODER: 5,
        PONTOS: 0
    }
]



async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandoBlck() {
    let random = Math.random()
    let result
    switch (true) {
        case random < 0.33:
            result = 'Reta'
            break;
        case random < 0.66:
            result = 'Curva'
            break;
        default:
            result = 'Confronto'
    }
    return result
}
function getRandomPlayer(players) {
    const index = Math.floor(Math.random() * players.length);
    return players[index];
}

async function logRollResult(characterName, block, diceResult, attribut) {
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribut} = ${diceResult + attribut}`)
}

async function playRaceEngine(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`)

        //sortear bloco
        let block = await getRandoBlck();
        console.log(`Bloco: ${block}`)

        //rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;


        if (block === 'Reta') {
            totalTestSkill1 = diceResult1 + character1.VELOCIDADE
            totalTestSkill2 = diceResult2 + character2.VELOCIDADE

            await logRollResult(character1.NOME, 'velocidade', diceResult1, character1.VELOCIDADE)
            await logRollResult(character2.NOME, 'velocidade', diceResult2, character2.VELOCIDADE)
        }
        if (block === 'Curva') {
            totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE
            totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE

            await logRollResult(character1.NOME, 'MANOBRABILIDADE', diceResult1, character1.MANOBRABILIDADE)
            await logRollResult(character2.NOME, 'MANOBRABILIDADE', diceResult2, character2.MANOBRABILIDADE)
        }
        if (block === 'Confronto') {
           let powerResult1 = diceResult1 + character1.PODER
           let powerResult2 = diceResult2 + character2.PODER
           
           console.log(`${character1.NOME} confrontou com ${character2.NOME}🥊`)

            await logRollResult(character1.NOME, 'poder', diceResult1, character1.PODER)
            await logRollResult(character2.NOME, 'poder', diceResult2, character2.PODER)

            if(powerResult1 > powerResult2 && character2.PONTOS > 0){
                console.log(`${character1.NOME} Venceu o confroto! ${character2.NOME} Perdeu 1 Ponto`); 
                character2.PONTOS--;
            }
            if(powerResult2 > powerResult1 && character1.PONTOS > 0){
                console.log(`${character2.NOME} Venceu o confroto! ${character1.NOME} Perdeu 1 Ponto`);
                character1.PONTOS--;

            }
         

            console.log(powerResult1 === powerResult2 ? 'Confronto empatado" Nenhum ponto foi perdido' : '')
        

        }
        

        if(totalTestSkill1 > totalTestSkill2){
            console.log(`${character1.NOME} Marcou um ponto!`)
            character1.PONTOS++;
        }if(totalTestSkill2 > totalTestSkill1){
            console.log(`${character2.NOME} marcou um ponto!`)
            character2.PONTOS++
        }else if(totalTestSkill1 === totalTestSkill2){
            console.log('Empate! nenhum ponto foi perdido')
        }
        console.log('..................................................')
        continue;
    }


}

async function declareWinner(character1, character2) {
    console.log('Resultado fina:')
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`)   
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`)
    
    if(character1.PONTOS > character2.PONTOS)
        console.log(`\n${character1.NOME} venceu a corrida! Parabéns 🏆`)
    else if(character2.PONTOS > character1.PONTOS)
        console.log(`\n${character2.NOME} venceu a corrida! Parabéns 🏆`)
    else
        console.log('A corrida terminou em empate')
    
}

(async function main() {
    const player1 = getRandomPlayer(players)
    const player2 = getRandomPlayer(players)

    console.log(`🏁🚨 CORRIDA ENTRE ${player1.NOME} E ${player2.NOME} COMENÇANDO ...\n`)

    await playRaceEngine(player1, player2)
    await declareWinner(player1, player2)
})()
