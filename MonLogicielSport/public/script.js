// Gestion de la CONNEXION
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const mdp = document.getElementById('mdp').value;

        try {
            // Utilisation d'un chemin relatif pour éviter les erreurs de port
            const reponse = await fetch('/connexion', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, mdp })
            });

            const data = await reponse.json();

            if (reponse.ok && data.success) {
                // On enregistre le badge (token) et le rôle
                localStorage.setItem('monBadge', data.badge);
                localStorage.setItem('monRole', data.role);

                // Redirection selon le rôle
                if (data.role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            } else {
                alert("Erreur : " + (data.message || "Identifiants incorrects"));
            }
        } catch (erreur) {
            console.error("Erreur de connexion:", erreur);
            alert("Le serveur ne répond pas. Vérifiez que 'node index.js' tourne bien.");
        }
    });
}

// Gestion de l'INSCRIPTION (si vous avez un formulaire d'inscription)
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const prenom = document.getElementById('regPrenom').value;
        const email = document.getElementById('regEmail').value;
        const mdp = document.getElementById('regMdp').value;

        try {
            const reponse = await fetch('/inscription', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prenom, email, mdp })
            });

            if (reponse.ok) {
                alert("Compte créé avec succès ! Connectez-vous.");
                window.location.reload();
            } else {
                const data = await reponse.json();
                alert("Erreur : " + data.message);
            }
        } catch (erreur) {
            alert("Erreur lors de l'inscription.");
        }
    });
}