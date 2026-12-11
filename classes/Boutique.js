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
            document.querySelector("#liste-jeux").createElement = '<div class="card"> <div class="infos"> <p>Titre</p> <h4>Prix: </h4> <p>Prix</p> <h4>Categorie: </h4> <p>Categorie</p> <p>Type de prix</p> </div> <button class="btn" name="supprimer">Supprimer</button> </div>'
        });
            // DEBUG
            console.log(this.jeux);
    };
    nombreJeux(){
        return this.jeux.length;
    }
};