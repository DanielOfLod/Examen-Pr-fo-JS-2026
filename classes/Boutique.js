export class Boutique{
    jeux = [];

    ajouterJeu(){
        let jeu = new Jeu(newJeuNom.value, newJeuPrix.value, newJeuCategorie.value, newJeuTypePrix.value);
        this.jeux.push(jeu);

            // DEBUG
            console.log(this.jeux);
    };
    supprimerFilm(){ //Supprime un film grâce à son INDEX
        this.jeux.splice(index, 1);

            // DEBUG
            console.log("Le jeu a bien été supprimé!");
            console.log(this.jeux);
    };
    afficherJeux(){
        return this.jeux;

            // DEBUG
            console.log(this.jeux);
    }
    nombreJeux(){
        return this.jeux.length;
    }
}