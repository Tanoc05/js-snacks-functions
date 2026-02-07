/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "giorgia", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function foo(names){
    let arr = [];

    for(let i = 0 ; i < names.length;i++){
        arr.push(names[i].charAt(0));
    }

    return arr;
}


// Invoca la funzione qui e stampa il risultato in console

console.log(foo(names));

//Risultato atteso: ["A", "L", "M", "A", "G", "A"]