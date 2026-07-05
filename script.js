let geheimeZahl = Math.floor(Math.random() * 100) + 1;
console.log(geheimeZahl);

let button = document.getElementById("absenden");
let eingabefeld = document.getElementById("eingabe");
let meldung = document.getElementById("meldung");

function rateVersuch() {
    let eingabe = Number(eingabefeld.value);

    if (eingabe < 1 || eingabe > 100) {
        meldung.textContent = "Ungültige Eingabe";
        return;
    }

    if (eingabe < geheimeZahl) {
        meldung.textContent = "zu klein";
    }
    else if (eingabe > geheimeZahl) {
        meldung.textContent = "zu groß";
    }
    else {
        meldung.textContent = "richtig";
    }
}

button.addEventListener("click", function () {
    rateVersuch();
});

eingabefeld.addEventListener("keydown", function (ereignis) {
    if (ereignis.key === "Enter") {
        rateVersuch();
    }
});