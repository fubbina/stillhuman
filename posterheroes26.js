// ===================================
// FRASI DISPONIBILI
// ===================================

const testi = [

    "Error 404.<br>Not everything has an answer. Try again.",

    "Error 404.<br>The answer does not exist. Try again.",

    "Error 404.<br>Some questions remain open. Try again.",

    "Error 404.<br>Searching is not always finding. Try again.",

    "Error 404.<br>Not everything can be decoded. Try again.",

    "Error 404.<br>The system has no response. Try again."

];


// ===================================
// VELOCITÀ SCRITTURA
// ===================================

const velocitaScrittura = 200;


// ===================================
// SCELTA FRASE CASUALE
// ===================================

const testo = testi[
    Math.floor(Math.random() * testi.length)
];


// ===================================
// ANIMAZIONE SCRITTURA
// ===================================

const elementoTesto = document.getElementById("text");
const cursore = document.getElementById("cursor");

let posizione = 0;


function scrivi(){

    if(posizione < testo.length){


        // Gestione del tag <br>
        if(testo.substr(posizione,4) === "<br>"){

            elementoTesto.innerHTML += "<br>";

            posizione += 4;

        }
        else{

            elementoTesto.innerHTML += testo.charAt(posizione);

            posizione++;

        }


        setTimeout(
            scrivi,
            velocitaScrittura
        );

    }

}



// ===================================
// AVVIO
// ===================================

setTimeout(()=>{

    cursore.style.display="none";

    scrivi();

},1500);
