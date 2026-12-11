// IMPORTS
import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {calculerReduction} from "./fonctions/fonctions.js";
import {verifierPrix} from "./fonctions/fonctions.js";

import "./data/jeux.js";

// DOM
const form = document.getElementById("form");
const newJeuNom = document.querySelector(".ajoutNom");
const newJeuPrix = document.querySelector(".ajoutPrix");
const newJeuCategorie = document.querySelector("#categorie");
const btnAjouter = document.querySelector(".btnAjouter");
const listeJeux = document.getElementById("liste-jeux");

const btnSupprimer = document.querySelector(".btnSsupprimer");

// VARIABLES GENERALES




// CREATION DE MA BILBIOTHEQUE
let Bibli1 = new Boutique();

Bibli1.jeux.push(jeu1);
Bibli1.jeux.push(jeu2);
Bibli1.jeux.push(jeu3);
Bibli1.jeux.push(jeu4);

// ACTIONS
form.addEventListener("submit", (event) =>{
    event.preventDefault();

    Bibli1.ajouterJeu();
});

btnSupprimer.addEventListener("click", (event) =>{
    event.preventDefault();


});



btnAjouter.addEventListener("click", (event)=>{
    event.preventDefault();

    Bibli1.ajouterJeu();
})

// DEBUG
console.log(Bibli1.jeux)
console.log(Bibli1.length)