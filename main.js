// IMPORTS
import {Jeu} from "./classes/Jeu.js";
import {Boutique} from "./classes/Boutique.js";
import {JeuxInit} from "./data/jeux.js";
import {calculerReduction} from "./fonctions/fonctions.js";
import {verifierPrix} from "./fonctions/fonctions.js";

// DOM
const form = document.querySelector("#form");
const newJeuNom = document.querySelector(".ajoutNom");
const newJeuPrix = document.querySelector(".ajoutPrix");
const newJeuCategorie = document.querySelector("#categorie");
const btnAjouter = document.querySelector(".btnAjouter");


// VARIABLES GENERALES

// CREATION DE MA BILBIOTHEQUe
let Bibli1 = new Boutique();

console.log(Bibli1.jeux);
Bibli1.jeux.push(JeuxInit.jeux)

// ACTIONS
