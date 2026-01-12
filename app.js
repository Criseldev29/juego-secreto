let numSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numMax = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroDeUsuario);
    if (numeroDeUsuario == numSecreto){
        intentos++;
        asignarTextoElemento('p', `¡Acertaste el número en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        asignarTextoElemento('h2', `Intentos: ${intentos}`);
    }else{
        if(numeroDeUsuario > numSecreto){
            asignarTextoElemento('p', 'El número es menor');
        }else{
            asignarTextoElemento('p', 'El número es mayor');
        }
        intentos++;
        asignarTextoElemento('h2', `Intentos: ${intentos}`);
        limpiarCaja();
    }
    return 
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';

}

function reiniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
}

function generarNumeroSecreto(){
    let numSecreto = Math.floor(Math.random()*10)+1;

    console.log(numSecreto)
    console.log(listaNumerosSorteados)

    if(listaNumerosSorteados.length == numMax){
    asignarTextoElemento('p', '¡Ya se jugaron todos los números posibles!');
    }else{

    if(listaNumerosSorteados.includes(numSecreto)){
        return generarNumeroSecreto();
    }else{
        listaNumerosSorteados.push(numSecreto);
        return numSecreto;
    }
}}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'El juego secreto');
    asignarTextoElemento('p', `Elige un número entre el 1 y el ${numMax}`);
    asignarTextoElemento('h2', '');
    numSecreto = generarNumeroSecreto();
    intentos = 0;
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales()