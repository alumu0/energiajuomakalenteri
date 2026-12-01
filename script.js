
const juomat = [
    "Euro Shopper – Original",
    "Battery – No Calorie Lime",
    "Monster – Mango Loco (mango)",
    "Red Bull – Original",
    "Nocco – Caribbean (ananas)",
    "Teho – Mustikka-Granaattiomena",
    "Megaforce – Original",
    "Celsius – Peach Vibe (persikka)",
    "Battery – Jungled (trooppinen hedelmä)",
    "ED – Greenfruit",
    "Monster – Ultra White (sitrus)",
    "Red Bull – Coconut Berry (kookos-mustikka)",
    "Cult – Original",
    "Battery – Remix (hedelmäsekoitus)",
    "Nocco – Juicy Breeze (persikka-mansikka)",
    "Mad-Croc – Original",
    "Monster – Pipeline Punch (passionhedelmä-appelsiini-guava)",
    "Teho – Super",
    "Megaforce – Sugarfree",
    "Battery – Original",
    "ED – Original",
    "Monster – Original",
    "Teho – Original",
    "Kultainen ES"
];

const luukut = document.querySelectorAll(".door");
const ikkuna = document.getElementById("popup");
const nimi = document.getElementById("drink-name");
const kuva = document.getElementById("drink-image");

const tanaan = new Date();
let nykyinenPaiva = 0;
if (tanaan.getMonth() === 11) {
    nykyinenPaiva = tanaan.getDate();
}


for (let i = 0; i < luukut.length; i++) {
    const numero = i + 1;

    if (numero > nykyinenPaiva) {
        luukut[i].classList.add("locked");
        luukut[i].disabled = true;
    }

    if (numero === nykyinenPaiva) {
        luukut[i].classList.add("today");
    }

    luukut[i].addEventListener("click", function() {
        nimi.textContent = juomat[i];
        kuva.src = "kuvat/" + numero + ".jpg";
        kuva.alt = juomat[i];
        ikkuna.showModal();
    });
}

document.getElementById("close-button").addEventListener("click", function() {
    ikkuna.close();
});
