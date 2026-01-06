// Fonction pour calculer l'âge à partir de la date de naissance
const calculerAge = (dateNaissance) => {
    if (!dateNaissance) return 0; // Sécurité
    const aujourdhui = new Date();
    const naissance = new Date(dateNaissance);
    let age = aujourdhui.getFullYear() - naissance.getFullYear();
    const m = aujourdhui.getMonth() - naissance.getMonth();
    if (m < 0 || (m === 0 && aujourdhui.getDate() < naissance.getDate())) {
        age--;
    }
    return age;
};

// Fonction pour l'IMC (Poids / Taille²)
const calculerIMC = (poids, tailleEnCm) => {
    const tailleEnMetres = tailleEnCm / 100;
    return (poids / (tailleEnMetres * tailleEnMetres)).toFixed(2);
};

// Fonction pour le Métabolisme de Base (Formule de votre doc)
const calculerMetabolisme = (poids, taille, age, sexe) => {
    if (sexe === 'Homme') {
        return (13.707 * poids + 492.3 * (taille/100) + 6.673 * age + 77.607).toFixed(0);
    } else {
        return (9.740 * poids + 172.9 * (taille/100) + 4.737 * age + 667.051).toFixed(0);
    }
};

// Cette fonction donne l'interprétation de l'IMC
const interpreterIMC = (imc) => {
    if (imc < 18.5) return "Insuffisance pondérale (maigreur).";
    if (imc >= 18.5 && imc <= 24.9) return "Poids normal. Bravo !";
    if (imc >= 25 && imc <= 29.9) return "Surpoids.";
    if (imc >= 30 && imc <= 34.9) return "Obésité modérée.";
    return "Obésité importante.";
};

// Formule : (Poids * 25) + (10% des calories brûlées)
const calculerBesoinEau = (poids, calories) => {
    const base = poids * 25;
    const bonusActivite = calories * 0.1; 
    const totalMl = base + bonusActivite;
    return (totalMl / 1000).toFixed(2); // Donne un résultat comme "2.55" litres
};

module.exports = { calculerAge, calculerIMC, calculerMetabolisme, interpreterIMC, calculerBesoinEau };