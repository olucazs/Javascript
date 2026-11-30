/* 
&& -> false && true -> O valor;
|| -> true || false -> Retorna valor verdadeiro;


function comprimentar(){
    return 'Oi';
}

// const vaiExecutar = null;
const vaiExecutar = 'Sim';

console.log(vaiExecutar && comprimentar());
*/

//console.log(0 || false || null || 'Luiz' || true);

const corEscolhida = 'vermelho';
const corPadrao = corEscolhida || 'preto';

console.log(corPadrao)