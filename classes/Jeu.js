import { verifierPrix } from "../fonctions/fonctions.js";

export class Jeu{
    constructor(titre, prix, genre, typePrix){
        this.titre = titre;
        this.prix = prix;
        this.genre = genre;
        this.typePrix = verifierPrix();
    };

    afficher(){
        return (this.titre, "\nPrix: ", this.prix, "€\nGenre: ", this.genre, "\n", this.typePrix);
    };
};