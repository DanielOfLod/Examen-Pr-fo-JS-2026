import {Jeu} from "../classes/Jeu.js"

export class Boutique{
    jeux = [];

    ajouterJeu(nom, prix, categorie, type){
        let jeu = new Jeu(nom, prix, categorie, type)
        this.jeux.push(jeu);

            // DEBUG
            console.log(this.jeux);
    };
    supprimerJeu(){
        // this.jeux.splice(index, 1);

            // DEBUG
            console.log("Le jeu a bien été supprimé!");
            console.log(this.jeux);
    };
    afficherJeux(){
        this.jeux.forEach(jeu => {
            document.querySelector("#liste-jeux").createElement = '<p>Suce</p>'
        });
            // DEBUG
            console.log(this.jeux);
    };
    nombreJeux(){
        return this.jeux.length;
    }
};