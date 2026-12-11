export function calculerReduction(prix){
    if(prix > 60){
        prix = prix * 0.9;
    };
    return prix;
};

export function verifierPrix(prix){
    let typePrix = null;
    if(prix > 70){
        typePrix = "Jeu cher";
    }else{
        typePrix = "Prix correct";
    };
    return typePrix;

};