// ===================================
// FRASI DISPONIBILI
// ===================================

const testi = [

    "Error 404.<br>Not everything has an answer.<br> Try again.",

    "Error 404.<br>The answer does not exist.<br> Try again.",

    "Error 404.<br>Some questions remain open.<br> Try again.",

    "Error 404.<br>Searching is not always finding.<br> Try again.",

    "Error 404.<br>Not everything can be decoded.<br> Try again.",

    "Error 404.<br>The system has no response.<br> Try again."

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
