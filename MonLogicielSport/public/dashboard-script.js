const badge = localStorage.getItem('monBadge');
if (!badge) window.location.href = 'index.html';

let monGraphique = null;
let radarChart = null;

async function initialiserDashboard() {
    const user = await chargerProfil();
    const dernierTest = await chargerHistoriqueSante();
    await dessinerGraphiquePoids();
    await dessinerRadarBienEtre(); // Nouveau !
    
    if (user && user.poids) {
        const calories = calculerCalories(user);
        genererNutrition(calories);
        genererSport(user, (user.poids / ((user.taille/100)**2)), dernierTest);
    }
}

// --- NOUVEAU : GRAPHIQUE RADAR (ÉQUILIBRE MENTAL) ---
async function dessinerRadarBienEtre() {
    const res = await fetch('/api/histoire-bienetre', { headers: {'Authorization': 'Bearer ' + badge} });
    const data = await res.json();
    
    if (data.length === 0) return;
    const d = data[0]; // On prend la dernière saisie

    const ctx = document.getElementById('radarChart').getContext('2d');
    if(radarChart) radarChart.destroy();

    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Sommeil', 'Stress (Inversé)', 'Énergie'],
            datasets: [{
                label: 'Ma Forme',
                data: [d.sommeil, (11 - d.stress), d.energie],
                backgroundColor: 'rgba(233, 69, 96, 0.2)',
                borderColor: '#e94560',
                pointBackgroundColor: '#e94560'
            }]
        },
        options: {
            scales: { r: { suggestMin: 0, suggestMax: 10 } }
        }
    });
}

// --- NOUVEAU : GÉNÉRATION DU PDF ---
function genererPDF() {
    const element = document.getElementById('bilan-a-imprimer');
    const options = {
        margin: 10,
        filename: 'Mon_Bilan_Sport_Sante.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    // On cache le bouton pendant l'impression
    html2pdf().set(options).from(element).save();
}

// --- (Gardez vos fonctions chargerProfil, calculerSante, genererSport etc.) ---

// Rappel pour le chargement :
initialiserDashboard();

let timerInterval;
function demarrerChrono(duree) {
    clearInterval(timerInterval);
    let tempsRestant = duree;
    const display = document.getElementById('timerDisplay');
    const status = document.getElementById('timerStatus');
    
    status.innerText = "Allez ! 30 squats en 45 secondes !";
    
    timerInterval = setInterval(() => {
        tempsRestant--;
        let secondes = tempsRestant;
        display.innerText = `00:${secondes < 10 ? '0' : ''}${secondes}`;

        if (tempsRestant <= 0) {
            clearInterval(timerInterval);
            display.innerText = "FINI !";
            status.innerText = "Prenez votre pouls P2 immédiatement !";
            // Petit son d'alerte optionnel
            window.navigator.vibrate(500); 
        }
    }, 1000);
}

function resetChrono() {
    clearInterval(timerInterval);
    document.getElementById('timerDisplay').innerText = "00:45";
    document.getElementById('timerStatus').innerText = "";
}