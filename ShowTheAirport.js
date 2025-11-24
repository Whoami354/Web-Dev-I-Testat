const models = [
    {
        name: "Albatros 4,4,20m Spw",
        price: 449,
        type: "segler",
        img: "Albatros.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/Albatros4/albatros4.htm",
    },
    {
        name: "A-Spatz, 5,28m",
        price: 731,
        type: "segler",
        img: "A-Spatz.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/A-Spatz/a-spatz.htm",
    },
    {
        name: "Cumulus III f, 4,52m",
        price: 538,
        type: "segler",
        img: "Cumulus_III_f.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/cumulus/cumulus.htm",
    },
    {
        name: "DFS Habicht, 3,88m",
        price: 358,
        type: "segler",
        img: "DFS_Habicht.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/habicht/habicht.htm",
    },
    {
        name: "ASK 13, 5,33m",
        price: 611,
        type: "segler",
        img: "ASK_13.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/ask13/ask13.htm",
    },
    {
        name: "H.W.4 Flamengo, 6,00m",
        price: 780,
        type: "segler",
        img: "H_W_4_Flamengo.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/flamengo/flamengo.htm",
    },
    {
        name: "B25C Mitchell, 3,43m",
        price: 874,
        type: "motorflieger",
        img: "B25C_Mitchell.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/mitchell/mitchell.htm",
    },
    {
        name: "JODEL BeBe D9, 3,50m",
        price: 954,
        type: "motorflieger",
        img: "JODEL_BeBe_D9.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/Jodel/jodel.htm",
    },
    {
        name: "Boeing Stearman PT17, 3,26m",
        price: 989,
        type: "motorflieger",
        img: "Boeing_Stearman_PT17.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/stearman-pt17/pt-17.htm",
    },
    {
        name: "AirTractor, 3,24m",
        price: 576,
        type: "motorflieger",
        img: "AirTractor.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/airtractor/airtractor.htm",
    },
    {
        name: "Piper Pawnee, 2,70m",
        price: 485,
        type: "motorflieger",
        img: "Piper_Pawnee.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/piper/piper.htm",
    },
    {
        name: "Broussard, 3,05m",
        price: 522,
        type: "motorflieger",
        img: "Broussard.jpg",
        href: "https://www.schneider-modell.at/fliegerbilder/broussard/broussard.htm",
    },
];
let segler = document.getElementById("Segler.checkbox");
let motorflieger = document.getElementById("Motorflieger.checkbox");
function render_model() {
    let model = document.getElementById("Model_Container");
    let counter_segler = 0;
    let counter_motorflieger = 0;
    let limit = 3;
    model.innerHTML = "";
    for (let i = 0; i < models.length; i++) {
        if (
            (segler.checked && !motorflieger.checked) ||
            (!segler.checked && motorflieger.checked)
        ) {
            limit = 6;
        }
        if (
            (segler.checked &&
                models[i].type == "segler" &&
                counter_segler < limit) ||
            (motorflieger.checked &&
                models[i].type == "motorflieger" &&
                counter_motorflieger < limit)
        ) {
            model.innerHTML += `<a href="${models[i].href}" class="card">
            <img
                src="${models[i].img}"
                alt="${models[i].name}"
            />
            <div class="card_content">
                <p>${models[i].name}</p>
                <p class="price">${models[i].price} €</p>
            </div>
        </a>`;
            if (models[i].type == "segler") {
                counter_segler++;
            } else {
                counter_motorflieger++;
            }
        }
    }
}
function load_random_highlights() {
    let container = document.getElementById("highlight");
    let random_number = Math.floor(Math.random() * models.length);
    container.innerHTML = `<div class="image_highlight">
    <img
        class="image_from_highlight"
        src="${models[random_number].img}"
        alt="${models[random_number].name}"
    />
</div>
<div class="information_highlight">
    <h2>UNSER HIGHLIGHT</h2>
    <p>${models[random_number].name}</p>
    <p>${models[random_number].price} €</p>
    <a
        href="${models[random_number].href}"
        ><button class="offer_highlight" type="button">
            Zum Modell
        </button></a
    >
</div>`;
}
segler.addEventListener("change", () => {
    render_model();
});
motorflieger.addEventListener("change", () => {
    render_model();
});
render_model();
load_random_highlights();
