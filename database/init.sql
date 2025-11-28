CREATE TABLE IF NOT EXISTS taches (
    id SERIAL PRIMARY KEY,
    texte VARCHAR(255) NOT NULL,
    termine BOOLEAN DEFAULT FALSE,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO taches (texte, termine) VALUES 
('Apprendre Docker', true),
('Créer une application full-stack', false),
('Préparer la documentation', false)
ON CONFLICT DO NOTHING;
