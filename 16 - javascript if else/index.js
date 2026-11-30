const hora = 11;;

if ( hora >= 0 && hora < 12 ){
    console.log('Bom dia, Lucas!')
}else if ( hora >= 12  && hora < 18){
    console.log('Boa tarde, Lucas!')
}else if( hora > 18 ){
    console.log('Boa noite, Lucas!')
}else{
    console.log('Esse horário não existe.')
}
