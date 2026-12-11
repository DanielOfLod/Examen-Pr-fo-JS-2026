export function calculerReduction(prix){
    if(Jeu.prix > 60){
        Jeu.prix = Jeu.prix * 0.9;
    }
    return Jeu.prix;
}