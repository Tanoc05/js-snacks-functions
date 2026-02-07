/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';
const oraAttuale = new Date();
// console.log(oraAttuale.getHours());

// Dichiara la funzione qui.

const foo = (name) =>{
    let ora = oraAttuale.getHours();
    if(ora < 13 && ora > 5){
        return "buongiorno " + name + " sono le " + ora;
    }else if (ora <= 17){
        return "buon pomeriggio " + name + " sono le " + ora;
    }else if(ora > 17){
        return "buonasera " + name + " sono le " + ora;
    }
}


// Invoca la funzione qui e stampa il risultato in console
console.log(foo(name));


//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.