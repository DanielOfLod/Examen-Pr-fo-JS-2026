import {Jeu} from "../classes/Jeu.js"

export class Boutique{
    jeux = [];

    ajouterJeu(nom, prix, categorie, type){
        let jeu = new Jeu(nom, prix, categorie, type)
        let liste = document.querySelector("#liste-jeux")

        liste.createElement = '<div class="card"> <div class="infos"> <p>${newJeuNom.value}</p> <h4>Prix: </h4> <p>${newJeuPrix.value}</p> <h4>Categorie: </h4> <p>${newJeuCategorie.value}</p> </div> <button class="btnSupprimer" name="supprimer">Supprimer</button> </div>'


        this.jeux.push(jeu)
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
        const list = document.querySelector("#liste-jeux");
        const card = document.querySelector(".card");
        this.jeux.forEach(jeu => {
            const card = document.createElement("div");
            const contenu = `
                    <div class="card">
                        <h5>${jeu.titre}</h5>
                        <p>${jeu.prix}</p>
                        <p>${jeu.categorie}</p>
                    </div>
                    `;

            list.innerHTML += contenu;
        });

            // DEBUG
            console.log(this.jeux);
    };
    nombreJeux(){
        return this.jeux.length;
    };
};