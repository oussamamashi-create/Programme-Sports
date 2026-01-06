CREATE TABLE utilisateurs (
    id SERIAL PRIMARY KEY,
    nom TEXT,
    prenom TEXT,
    email TEXT UNIQUE,
    mot_de_passe TEXT,
    role TEXT DEFAULT 'athlete', -- peut être 'admin' ou 'athlete'
    date_naissance DATE,
    est_actif BOOLEAN DEFAULT FALSE -- l'admin devra mettre TRUE pour activer
);