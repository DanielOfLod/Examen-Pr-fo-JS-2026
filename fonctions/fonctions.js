export function calculerReduction(prix){
    if(Jeu.prix > 60){
        Jeu.prix = Jeu.prix * 0.9;
    };
    return Jeu.prix;
};

export function verifierPrix(prix){
    if(Jeu.prix > 70){
        typePrix = "Jeu cher";
    }else{
        typePrix = "Prix correct";
    };
    return typePrix;
    
};