/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/





/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* In JS i datatype sono attributi che specifica il tipo di valore che una variabile può contenere; ne esistono due macrocategorie:
- Primitivi: rappresentati dal loro valore, sono i "modelli base" dei dati e includono: 
Stringhe: sequenze di caratteri (che possono essere sia lettere che numeri) racchiuse tra apici (' '), doppi apici (" ") o backtick (` `). Numeri: sono valori puramente numerici (non hanno apici o backtick) sia interi che decimali.
Booleani: sono identità logiche che possono assumere solo i valori Vero (true) o Falso (false).
Undefined: rappresenta una variabile dichiarata ma non ancora assegnata a un valore specifico (nata vuota).
Null: rappresenta una variabile dichiarata e poi intenzionalmente svuotata.
BigInt: rappresenta numeri interi molto grandi, oltre il limite dei numeri normali.
Symbol.
-strutturati: rappresentano collezioni di dati e includono:
Array: sono liste  di valori ordinati da 0 in poi, si scrivono tra parentesi quadre e mettendo dentro apici i singoli valori (puo contenere tutti i datatype).
es: let ingredienti = [
  'farina',
  'uova',
  'burro'
]
Oggetti: sono coppie chiave-valore, racchiusi tra parentesi graffe.
es: let myData = {
nome : 'martina',
cognome :  'aridelli',
eta : 28
}
dove "nome", "cognome" ed "eta" sono le chiavi (che devono essere necessariamente stringhe), mentre 'martina', 'aridelli' e 28 sono i rispettivi valori (che possono essere qualunque tipo di datatype).
Funzioni: sono blocchi di codici che possono essere rieseguiti quando vengono richiamati
*/





/* ESERCIZIO 2
 Descrivi cos'è un oggetto in JavaScript, con parole tue.
*/ 

/*Gli oggetti sono collezioni di coppie chiave-valore, racchiusi tra parentesi graffe.
es: let myData = {
nome : 'martina',
cognome :  'aridelli',
eta : 28
}
le chiavi ("nome", "cognome" ed "eta") sono stringhe, mentre i valori ('martina', 'aridelli' e 28) possono essere di qualsiasi tipo.
Sono utilizzati per rappresentare delle entita piu complesse combinandone i dati.*/






/* ESERCIZIO 3
 Scriti il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/


let num = 12;
let num1 = 20;

let somma = num + num1;
console.log(somma); // 32

oppure: 

console.log(12 + 20); //32






/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

 
let x = 12;





/* ESERCIZIO 5
 Crea una variable chiamata "name" e assegna ad essa il tuo nome, sotto forma di stringa.
*/


let name = 'Martina';





/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

 
let num2 = 4;
let risultato = num2 - x; // -8
console.log(risultato);





/* ESERCIZIO 7
 Crea un oggetto che ti rappresenti.
*/

let martina =  {
  nome: 'Martina',
  cognome: 'Aridelli',
  hobby: 'equitazione'
}





/* ESERCIZIO 8
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 Infine, verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
 NON HAI BISOGNO DI UN BLOCCO IF/ELSE. E' sufficiente utilizzare console.log().
*/

let name1 = 'john';
let name2 = 'John';

console.log(name1 != name2); // true
/* oppure */
console.log(name1 == name2); // false

console.log(name1 == name2.toLowerCase()); // true
