/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
function foo(word){
    let numVocali = 0;
    for(let i = 0 ; i < word.length; i++ ){
        let char = word[i];
        if(char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){
            numVocali++ ; 
        }
    }
    return numVocali;
}

const foo2 = (word) => {
    let numVocali = 0;
    for(let i = 0 ; i < word.length; i++ ){
        let char = word[i];
        if(char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){
            numVocali++ ; 
        }
    }
    return numVocali;
}


// Invoca la funzione qui e stampa il risultato in console
console.log(foo(word));


//Risultato atteso se si passa 'javascript': 3 (a, a, i)