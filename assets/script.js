let usdInput = document.querySelector('#usd'); //colhe info do ID no HTML
let eurInput = document.querySelector('#eur');
let brlInput = document.querySelector('#brl');

let valorUsd;
let valorEur;
let valorBrl;

usdInput.addEventListener('keyup', (valor) => { //ao soltar a tecla que esta sendo observada, dispara o evento em uma arrow function que
    valorUsd = usdInput.value; //armazena o valor digitado no ID na variável valorUsd
    valorEur = 0;
    valorBrl = 0;
    console.log('Valor em USD -> ' + valorUsd); //exibe no console o valor digitado
    let preco = calcula(valorUsd); //chama a função calcula passando o valor digitado como parametro
    console.log("DE USD PARA => EUR: " + preco[0]);
    console.log("DE USD PARA => BRL: " + preco[1]);
    document.querySelector('#eur').value = preco[0].toFixed(2);
    document.querySelector('#brl').value = preco[1].toFixed(2);
    return valorUsd; //retorna o valor digitado
});
//aqui também
eurInput.addEventListener('keyup', (valor) => {
    valorEur = eurInput.value;
    valorUsd = 0;
    valorBrl = 0;
    console.log('Valor em EUR -> ' + valorEur);
    let preco = calcula(valorEur);
    console.log("DE EUR PARA => USD: " + preco[0]);
    console.log("DE EUR PARA => BRL: " + preco[1]);
    document.querySelector('#usd').value = preco[0].toFixed(2);
    document.querySelector('#brl').value = preco[1].toFixed(2);
    return valorEur;
});
//e aqui também
brlInput.addEventListener('keyup', (valor) => {
    valorBrl = brlInput.value;
    valorEur = 0;
    valorUsd = 0;
    console.log('Valor em BRL -> ' + valorBrl);
    let preco = calcula(valorBrl);
    console.log("DE BRL PARA => USD: "  + preco[0]);
    console.log("DE BRL PARA => EUR: "  + preco[1]);
    document.querySelector('#usd').value = preco[0].toFixed(2);
    document.querySelector('#eur').value = preco[1].toFixed(2);
    return valorBrl;
});

function calcula(valor){
    if(valor == valorUsd){
        let valoresUsdBrl = [];
        valoresUsdBrl.push(valorUsd * 0.86);
        valoresUsdBrl.push(valorUsd * 5.53);
        return valoresUsdBrl;
    } else if (valor == valorEur){
        let valoresUsdBrl = [];
        valoresUsdBrl.push(valorEur * 1.16);
        valoresUsdBrl.push(valorEur * 6.40);
        return valoresUsdBrl;
    } else if (valor == valorBrl){
        let valoresEurUsd = [];
        valoresEurUsd.push(valorBrl * 0.18)
        valoresEurUsd.push(valorBrl * 0.16)
        return valoresEurUsd;
    }
}

let btnLimpar = document.querySelector('#limpar');
btnLimpar.addEventListener('click', limparBtn);

function limparBtn(){
    usdInput.value = '';
    eurInput.value = '';
    brlInput.value = '';
    
    valorUsd = 0;
    valorEur = 0; 
    valorBrl = 0;
    console.log('Limpo');
    
}


//quebra de linha no fim do codigo como python, ignore esse comentario

//logica: ao digitar no campo USD, o valor em EUR e BRL devem ser atualizados. Para isso, pego o valor armazenado
//na variavel, calculo e coloco no console log. e precisa gerar um valor em comum para o brl e eur, e assim por diante