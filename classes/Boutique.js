export class Boutique{
    bibliotheque = [];

    afficherJeux(){
        
    }
    ajouterJeu(){
        let jeu = new Jeu(newJeuNom.value, newJeuPrix.value, newJeuCategorie.value, newJeuTypePrix.value);
        this.bibliotheque.push(jeu);

            // DEBUG
            console.log(this.bibliotheque);
    };
    supprimerJeu(){
        

            // DEBUG
            console.log("Le jeu a bien été supprimé!");
            console.log(this.bibliotheque)
    };
}