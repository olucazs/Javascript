// Exemplo de condição normal.

const pontuacao  = 1000;

if (pontuacao >= 1000) {
    console.log('Usuário VIP!')
}else{
    console.log('Usuário normal!')
}

// Exemplo usando operação ternária.

const usuarioVip = pontuacao >= 1000 ? 'Usuário VIP!' : 'Usuário normal!';
console.log(usuarioVip);

// A interrogação (?) funciona como um if, e os dois pontos (:) funcionam como um else.