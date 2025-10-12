/*
    <button class="butao">Calcular</button><br>
    <button class="butao2">Calcular2</button><br>
    <button class="butao3">Calcular3</button><br>
    <button class="butao4">Calcular4</button>
*/

//calcular 1
document.getElementsByClassName('butao')[0].addEventListener('click', () =>  {alert('AVISO: Você foi avisado!');});

//ou poderia fazer assim:
//calcular 2
let botao2 = document.querySelector('.butao2');
botao2.addEventListener('click', () =>  {alert('AVISO: Você foi avisado (no segundo botao)!');});

//ou assim:
//calcular 3
let botao3 = document.querySelector('.butao3');
botao3.onclick = aviso;
function aviso() {
    alert('AVISO: Você foi avisado (no terceiro botao)!');
}

//ooooouu
//calcular 4

function avisar4() {
    alert('AVISO: Você foi avisado (no quarto botao)!');
}

let botao4 = document.querySelector('.butao4');
botao4.addEventListener('click', () =>  {
    avisar4()
});
