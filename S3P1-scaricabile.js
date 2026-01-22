/* ESERCIZIO 1
 Scrivi una funzione chiamata "crazySum" che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma di quei due valori, ma se il loro valore è lo stesso allora deve ritornare la loro somma moltiplicata per 3.
*/

function crazySum(a, b) {
  if (a===b) {
    return(a+b)*3
  } else {
    return a+b
  }
}

console.log("Esercizio 1: ", crazySun(3.3))
console.log("Esercizio 1: ", crazySun(3.4))

/* ESERCIZIO 2
 Scrivi una funzione chiamata "boundary", che accetta un numero intero come parametro e ritorna true se tale parametro è incluso tra 20 e 100 (incluso) o se è esattamente uguale a 400.
*/

function bonduary(a) {
  if ((a>=20 && a<=100) || a === 400) {
    return true
  } else {
    return false
  }
}

console.log("Esercizio 2: ", conduary(50))
console.log("Esercizio 2: ", conduary(400))
console.log("Esercizio 2: ", conduary(15))


/* ESERCIZIO 3
 Scrivi una funzione chiamata "reverseString", che accetta una stringa come parametro e la ritorna invertita (es.: EPICODE => EDOCIPE).
*/

ALTERNATIVA (CON SPLIT)
let frase="Ciao mondo, come va";
let words=frase.split("");
console.log(words);

function reverseString(str) {
  return str.split("").reverse().join("");
}

function reverseString(stringa){
    stringa.split("").reverse().log("")
    // stringa.reverse()
    // stringa.join("")
}
console.log("Esercizio 3:", reverseString("EPICODE"))

/* ESERCIZIO 4
 Scrivi una funzione chiamata "upperFirst", che accetta una stringa come parametro e la ritorna rendendo maiuscola ogni lettera iniziale di ogni parola.
*/

/*
function upperFirst(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
*/

function upperFirst(frase) {
    let parole = frase.split(" ")
    let risultato = []

    for (let i = 0; i< parole.length; i++){
        let parola = parole[i]
        let parolaMaiuscola = parola.charAt(0).toUpperCase()+parola.slice(1)
        risultato.push(parolaMaiuscola)
    }
    return risultato.join(" ")
}

console.log("Eserciio 4:", upperFirst("ciao a tutti quanti"));

ALTERNATIVA (.SLICE)

/* ESERCIZIO 5
 Scrivi una funzione chiamata "giveMeRandom", che accetta come parametro un numero chiamato n e ritorna un array contenente n numeri random contenuti tra 0 e 10.
*/

/*
function giveMeRandom(n) {
  let result = [];
  for (let i = 0; i < n; i++) {
    result.push(Math.floor(Math.random() * 11));
  }
  return result;
}
*/

function giveMeRandom(n) {
    let arr = []
    for (let i=0; i<n; i++){
        let nRandom=Math.floor(Math.random()*10)
    }
    return arr
}
console.log("Esercizio 5: ", giveMeRandom(5))

//EXTRA:
/* ESERCIZIO 1
 Scrivi una funzione chiamata "area" che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

function area(l1, l2) {
  return l1 * l2;
}

/* ESERCIZIO 2
 Scrivi una funzione chiamata "crazyDiff" che calcola la differenza assoluta (N, SE NEGATIVO, PUO' ESSERE TRASFORMATO IN N POSITIVO) tra un numero fornito e 19.
 Se il valore calcolato è più grande di 19, la funzione deve tornare tale risultato moltiplicato per 3.
*/

function crazyDiff(n) {
  let diff = Math.abs(n-19);
  if (diff > 19) {
    return diff * 3;
  } else {
    return diff
  }
}

console.log("Esercizio Extra 2: ", crazyDiff(4));
console.log("Esercizio Extra 2: ", crazyDiff(104));

/* ESERCIZIO 3
 Scrivi una funzione chiamata "codify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "code" all'inizio della stringa fornita e ritornare il risultato, ma se la stringa fornita comincia proprio con "code" allora deve ritornarla senza modifiche.
*/

function codify(str) {
  if (str.startsWith("code")) {
    return str;
  }
  return "code " + str;
}

function codify (frase) {
    if (frase.startsWith("code")) {
        return frase
    } else {
        return "code"+frase
    }
}

console.log("Esercizio Extra 3 "; codify("code in autostrada"));
console.log("Esercizio Extra 3 "; codify("cciao a tutti"));

/* ESERCIZIO 4
 Scrivi una funzione chiamata "check3and7" la quale accetta un numero intero positivo come parametro.
 La funzione deve controllare che tale parametro sia un multiplo di 3 o di 7, e in tal caso tornare true; altrimenti deve tornare false.
 SUGGERIMENTO: operatore modulo
*/

function check3and7(n) {
    if(n % 3 === 0 || n % 7 === 0) {
        return true
    } else {
        return false
    }
}
console.log("Esercizio Extra 4: ", check3and7(9));
console.log("Esercizio Extra 4: ", check3and7(21));
console.log("Esercizio Extra 4: ", check3and7(10));

/* ESERCIZIO 5
 Scrivi una funzione chiamata "cutString", che accetta una stringa come parametro e la ritorna senza il primo e l'ultimo carattere.
*/

function cutString(frase) {
  return frase.slice(1, -1);
}
console.log("Esercizio Extra 5: ", )

