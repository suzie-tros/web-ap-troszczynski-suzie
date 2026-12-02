// Informations sur un joueur de l'équipe Iron Phoenix
const pseudoJoueur = "Ashen";
const posteJoueur = "Duelliste";
let scoreSaison = 5210;


let moyenneParMatch = Math.round((scoreSaison / nombreMatchs) * 10) / 10;

console.log(pseudoJoueur + " : moyenne de " + moyenneParMatch + " points par match");

let depasse5000 = scoreSaison > 5000;

console.log(pseudoJoueur + " dépasse 5000 points : " + depasse5000);
