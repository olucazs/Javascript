/*

const data = new Date();
console.log('Dia', data.getDate());
console.log('Mês', data.getMonth() + 1);
console.log('Ano', data.getFullYear());
console.log('Hora', data.getHours());
console.log('Minutos', data.getMinutes());
console.log('Segundos', data.getSeconds());
console.log('Dia da semana', data.getDay());// 0 = Domingo, 6 = Sábado;

*/
function zeroAesqueda(num){
    return num >= 10 ? num : `0${num}`;
}

function formatData(data){
    const dia = zeroAesqueda(data.getDate());
    const mes = zeroAesqueda(data.getMonth() + 1);
    const ano = data.getFullYear();
    const hora = zeroAesqueda(data.getHours());
    const minutos = zeroAesqueda(data.getMinutes());
    const segundos = zeroAesqueda(data.getSeconds());
    return `${dia}/${mes}/${ano} - ${hora}:${minutos}:${segundos}`;
}

const data = new Date();
const dataBrasil = formatData(data);
console.log(dataBrasil);