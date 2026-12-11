export class Jeu{
    constructor(titre, prix, genre){
        this.titre = titre;
        this.prix = prix;
        this.genre = genre;
    };

    afficher(){
        return (this.titre, "\nPrix: ", this.prix, "€\nGenre: ", this.genre);
    };
};