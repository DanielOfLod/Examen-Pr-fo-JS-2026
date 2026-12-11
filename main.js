// IMPORTS
import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {calculerReduction} from "./fonctions/fonctions.js";
import {verifierPrix} from "./fonctions/fonctions.js";

import {jeu1} from "./data/jeux.js";
import {jeu2} from "./data/jeux.js";
import {jeu3} from "./data/jeux.js";
import {jeu4} from "./data/jeux.js";

// DOM
const form = document.getElementById("form");
const newJeuNom = document.querySelector(".ajoutNom");
const newJeuPrix = document.querySelector(".ajoutPrix");
const newJeuCategorie = document.querySelector("#categorie");
const btnAjouter = document.querySelector(".btnAjouter");
const listeJeux = document.getElementById("liste-jeux");
const nbrjeux = document.querySelector(".nbrJeux");

const btnJeuxChers = document.querySelector(".btnJeuxChers");
const btnSupprimer = document.querySelector(".btnSupprimer");

// VARIABLES GENERALES




// CREATION DE MA BILBIOTHEQUE
let Bibli1 = new Boutique();

Bibli1.ajouterJeu(jeu1);
Bibli1.ajouterJeu(jeu2);
Bibli1.ajouterJeu(jeu3);
Bibli1.ajouterJeu(jeu4);

// ACTIONS
form.addEventListener("submit", (event) =>{
    event.preventDefault();

    Bibli1.ajouterJeu(newJeuNom, newJeuPrix, newJeuCategorie, verifierPrix(this.newJeuPrix));
});

nbrjeux.textContent = Bibli1.jeux.length;

btnJeuxChers.addEventListener("click", (event)=>{
    event.preventDefault();

    Bibli1.jeux.forEach(element => {
        if(Jeu.prix > 60){
            
        }
    });
});

btnSupprimer.addEventListener("click", (event) =>{
    event.preventDefault();

    Bibli1.supprimerJeu();
});


btnAjouter.addEventListener("click", (event)=>{
    event.preventDefault();

    Bibli1.ajouterJeu(newJeuNom.value, newJeuPrix.value, newJeuCategorie.value, verifierPrix(newJeuPrix.value));
});





// DEBUG
console.log(Bibli1.jeux);
console.log(Bibli1.jeux.length);
Bibli1.afficherJeux();