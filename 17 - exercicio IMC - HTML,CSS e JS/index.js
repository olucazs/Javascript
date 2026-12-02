const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const resultado = document.getElementById("resultado");

function calcular(){
    const pesoValue = parseFloat(peso.value);
    const alturaValue = parseFloat(altura.value.replace(",", "."));
    const imc = pesoValue / (alturaValue * alturaValue);

    if ( imc < 18.5 ) {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Abaixo do peso`;
    }else if ( imc >= 18.5 && imc < 25 ) {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Peso normal`;
    }else if ( imc >= 25 && imc < 30 ) {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Sobrepeso`;
    }else if ( imc >= 30 && imc < 35 ) {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 1`;
    }else if ( imc >= 35 && imc < 40 ) {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 2`;
    }else if (isNaN(pesoValue) || isNaN(alturaValue) || alturaValue <= 0) {
    resultado.textContent = "Preencha peso e altura corretamente.";
    return;
    }else {
        resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - Obesidade grau 3`;
    }
}