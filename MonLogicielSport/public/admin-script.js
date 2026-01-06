// 1. RÉCUPÉRATION DES INFORMATIONS DE CONNEXION
const badge = localStorage.getItem('monBadge');
const role = localStorage.getItem('monRole');

// 2. SÉCURITÉ : Vérifie que c'est bien un admin
if (!badge || role !== 'admin') {
    window.location.href = 'index.html';
}

// 3. FONCTION POUR CHARGER LES UTILISATEURS
async function chargerUtilisateurs() {
    try {
        const reponse = await fetch('/admin/utilisateurs', {
            headers: { 'Authorization': 'Bearer ' + badge }
        });
        const data = await reponse.json();
        
        const tableBody = document.getElementById('userTableBody');
        tableBody.innerHTML = ''; // Vide le tableau actuel

        data.liste.forEach(user => {
            // Déterminer la classe CSS et l'icône selon le statut
            const estPremium = (user.est_abonne === true);
            const classeBadge = estPremium ? 'status-premium' : 'status-gratuit';
            const texteStatut = estPremium ? '✅ Premium' : '❌ Gratuit';
            const texteBouton = estPremium ? 'Retirer Premium' : 'Rendre Premium';

            tableBody.innerHTML += `
                <tr>
                    <td>${user.prenom}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td><span class="${classeBadge}">${texteStatut}</span></td>
                    <td>
                        <button class="small-btn" onclick="modifierStatut(${user.id}, ${estPremium})">
                            ${texteBouton}
                        </button>
                    </td>
                </tr>
            `;
        });
    } catch (erreur) {
        console.error("Erreur lors du chargement des athlètes :", erreur);
    }
}

// 4. FONCTION POUR CHANGER LE STATUT (Liée au bouton)
window.modifierStatut = async function(id, statutActuel) {
    try {
        const nouveauStatut = !statutActuel; // Inverse le statut

        const reponse = await fetch(`/admin/modifier-statut/${id}`, {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + badge 
            },
            body: JSON.stringify({ est_abonne: nouveauStatut })
        });

        if (reponse.ok) {
            // Rechargement complet pour garantir que le badge change de couleur
            window.location.reload();
        } else {
            alert("Erreur lors de la modification sur le serveur.");
        }
    } catch (err) {
        console.error("Erreur réseau :", err);
    }
};

// 5. GESTION DE LA DÉCONNEXION
document.getElementById('logoutBtn').onclick = () => {
    localStorage.clear();
    window.location.href = 'index.html';
};

// LANCER LE CHARGEMENT AU DÉMARRAGE
chargerUtilisateurs();

window.filtrerAthletes = function() {
    const input = document.getElementById('searchInput');
    const filtre = input.value.toLowerCase();
    const tableau = document.getElementById('userTableBody');
    const lignes = tableau.getElementsByTagName('tr');

    for (let i = 0; i < lignes.length; i++) {
        const cellulePrenom = lignes[i].getElementsByTagName('td')[0];
        const celluleEmail = lignes[i].getElementsByTagName('td')[1];
        
        if (cellulePrenom || celluleEmail) {
            const textePrenom = cellulePrenom.textContent || cellulePrenom.innerText;
            const texteEmail = celluleEmail.textContent || celluleEmail.innerText;
            
            if (textePrenom.toLowerCase().indexOf(filtre) > -1 || texteEmail.toLowerCase().indexOf(filtre) > -1) {
                lignes[i].style.display = ""; // On affiche
            } else {
                lignes[i].style.display = "none"; // On cache
            }
        }
    }
};