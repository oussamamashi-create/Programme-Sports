const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'MonLogicielSport',
    password: 'mashi1109', // <--- TON MOT DE PASSE PGADMIN
    port: 5432,
});

const SECRET_KEY = "cle_secrete_zinedine";

// Middleware de sécurité
const verifierBadge = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Accès refusé" });
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(403).json({ message: "Session expirée" });
        req.user = decoded;
        next();
    });
};

// --- ROUTES AUTHENTIFICATION ---
app.post('/inscription', async (req, res) => {
    try {
        const { prenom, email, mdp } = req.body;
        const hash = await bcrypt.hash(mdp, 10);
        await pool.query("INSERT INTO utilisateurs (prenom, email, mot_de_passe) VALUES ($1, $2, $3)", [prenom, email, hash]);
        res.json({ success: true });
    } catch (e) { res.status(500).json({ message: "Erreur" }); }
});

app.post('/connexion', async (req, res) => {
    const { email, mdp } = req.body;
    const result = await pool.query("SELECT * FROM utilisateurs WHERE email = $1", [email]);
    if (result.rows.length > 0 && await bcrypt.compare(mdp, result.rows[0].mot_de_passe)) {
        const token = jwt.sign({ id: result.rows[0].id }, SECRET_KEY);
        return res.json({ success: true, badge: token });
    }
    res.status(401).json({ message: "Identifiants incorrects" });
});

// --- ROUTES DONNÉES UTILISATEUR ---
app.get('/api/mon-profil', verifierBadge, async (req, res) => {
    const result = await pool.query("SELECT id, prenom, email, poids, poids_objectif, taille, age, genre FROM utilisateurs WHERE id = $1", [req.user.id]);
    res.json(result.rows[0]);
});

app.patch('/api/modifier-profil', verifierBadge, async (req, res) => {
    const { poids, poids_objectif, taille, age, genre } = req.body;
    await pool.query("UPDATE utilisateurs SET poids=$1, poids_objectif=$2, taille=$3, age=$4, genre=$5 WHERE id=$6", [poids, poids_objectif, taille, age, genre, req.user.id]);
    await pool.query("INSERT INTO poids_historique (utilisateur_id, poids) VALUES ($1, $2)", [req.user.id, poids]);
    res.json({ success: true });
});

app.get('/api/poids-histoire', verifierBadge, async (req, res) => {
    const result = await pool.query("SELECT poids, date_enregistrement FROM poids_historique WHERE utilisateur_id = $1 ORDER BY date_enregistrement ASC", [req.user.id]);
    res.json(result.rows);
});

// --- ROUTES TESTS SANTÉ (RUFFIER / TENSION) ---
app.post('/api/ajouter-test-sante', verifierBadge, async (req, res) => {
    const { sys, dia, p1, p2, p3, ruffier } = req.body;
    await pool.query("INSERT INTO tests_sante (utilisateur_id, systolique, diastolique, p1, p2, p3, indice_ruffier) VALUES ($1, $2, $3, $4, $5, $6, $7)", [req.user.id, sys, dia, p1, p2, p3, ruffier]);
    res.json({ success: true });
});

app.get('/api/histoire-sante', verifierBadge, async (req, res) => {
    const result = await pool.query("SELECT * FROM tests_sante WHERE utilisateur_id = $1 ORDER BY date_test DESC LIMIT 5", [req.user.id]);
    res.json(result.rows);
});

// --- ROUTES BIEN-ÊTRE ---
app.post('/api/ajouter-bienetre', verifierBadge, async (req, res) => {
    const { sommeil, stress, fatigue, energie } = req.body;
    await pool.query("INSERT INTO bienetre (utilisateur_id, sommeil, stress, fatigue, energie) VALUES ($1, $2, $3, $4, $5)", [req.user.id, sommeil, stress, fatigue, energie]);
    res.json({ success: true });
});

app.get('/api/histoire-bienetre', verifierBadge, async (req, res) => {
    const result = await pool.query("SELECT * FROM bienetre WHERE utilisateur_id = $1 ORDER BY date_saisie DESC LIMIT 5", [req.user.id]);
    res.json(result.rows);
});

app.listen(3000, () => console.log("🚀 Serveur sur http://localhost:3000"));