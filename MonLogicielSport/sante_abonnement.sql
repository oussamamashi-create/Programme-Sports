-- Tiroir pour les mesures de santé (Poids, Taille, FC...)
CREATE TABLE donnees_sante (
    id SERIAL PRIMARY KEY,
    utilisateur_id INTEGER REFERENCES utilisateurs(id), -- Relie la donnée à l'athlète
    poids FLOAT,
    taille FLOAT,
    imc FLOAT,
    tour_taille FLOAT,
    frequence_cardiaque_repos INTEGER,
    tension_systolique INTEGER,
    tension_diastolique INTEGER,
    date_mesure TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tiroir pour les abonnements
CREATE TABLE abonnements (
    id SERIAL PRIMARY KEY,
    utilisateur_id INTEGER REFERENCES utilisateurs(id),
    type_abonnement TEXT DEFAULT 'gratuit', -- 'gratuit', 'mensuel' ou 'annuel'
    essai_utilise BOOLEAN DEFAULT FALSE,
    date_fin_abonnement TIMESTAMP
);