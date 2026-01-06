document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nouvelUtilisateur = {
        prenom: document.getElementById('prenom').value,
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        mot_de_passe: document.getElementById('password').value,
        profession: document.getElementById('profession').value,
        date_naissance: document.getElementById('date_naissance').value,
        role: 'athlete' // Par défaut, tout le monde est athlète
    };

    const reponse = await fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nouvelUtilisateur)
    });

    const data = await reponse.json();

    if (reponse.ok) {
        alert("Compte créé avec succès ! Connectez-vous.");
        window.location.href = 'index.html';
    } else {
        document.getElementById('message').innerText = data.message || "Erreur lors de l'inscription";
    }
});