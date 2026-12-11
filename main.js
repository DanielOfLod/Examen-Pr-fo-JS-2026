// IMPORTS
import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {JeuxInit} from "./data/jeux.js";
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




// CREATION DE MA BILBIOTHEQUe
let Bibli1 = new Boutique();

console.log(Bibli1.jeux);
Bibli1.jeux.push(JeuxInit.jeu1);
Bibli1.jeux.push(JeuxInit.jeu2);
Bibli1.jeux.push(JeuxInit.jeu3);
Bibli1.jeux.push(JeuxInit.jeu4);

// ACTIONS
form.addEventListener("submit", (event) =>{
    event.preventDefault();

    Bibli1.ajouterJeu();
});

btnSupprimer.addEventListener("click", (event) =>{
    event.preventDefault();


});

listeJeux.afficherJeux();

btnAjouter.addEventListener("click", (event)=>{
    event.preventDefault();

    Bibli1.ajouterJeu();
})