function searchVehicle() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".vehicle-card");

    cards.forEach(card => {

        let title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}

let searchInput = document.getElementById("searchInput");
let cards = document.querySelectorAll(".trajet-card");
let suggestionsBox = document.getElementById("suggestions");
let noResult = document.getElementById("noResult");

searchInput.addEventListener("keyup", function () {

    let value = this.value.toLowerCase();
    let found = false;

    suggestionsBox.innerHTML = "";

    cards.forEach(card => {

        let text = card.textContent.toLowerCase();

        if (text.includes(value) && value !== "") {

            card.style.display = "block";
            found = true;

            // ajouter suggestion
            let div = document.createElement("div");
            div.textContent = card.querySelector("h3").textContent;

            div.onclick = function () {
                searchInput.value = div.textContent;
                suggestionsBox.style.display = "none";
                filterCards(div.textContent.toLowerCase());
            };

            suggestionsBox.appendChild(div);

        } else {
            card.style.display = "none";
        }

    });

    suggestionsBox.style.display = value ? "block" : "none";

    noResult.style.display = found ? "none" : "block";
});

function filterCards(value) {

    cards.forEach(card => {

        let text = card.textContent.toLowerCase();

        card.style.display = text.includes(value) ? "block" : "none";

    });

    function verifierReservation(event){
    event.preventDefault();

    let user = localStorage.getItem("user");

    if(user){
        alert("Réservation confirmée !");
        window.location.href = "confirmation.html";
    }
    else{
        alert("Veuillez vous connecter d'abord !");
        window.location.href = "login.html";
    }
}

function registerUser(event){
    event.preventDefault();

    let nom = document.getElementById("nom").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    localStorage.setItem("nom", nom);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Compte créé avec succès !");
    window.location.href = "login.html";
}

function loginUser(event){
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailStocke = localStorage.getItem("email");
    let passwordStocke = localStorage.getItem("password");

    if(email === emailStocke && password === passwordStocke){

        localStorage.setItem("connecte", "oui");

        alert("Connexion réussie !");
        window.location.href = "ticket.html";

    } else {

        alert("Email ou mot de passe incorrect.");

    }
}


function afficherQuestion(){
    document.getElementById("questionCompte").style.display = "block";
}
    
}

