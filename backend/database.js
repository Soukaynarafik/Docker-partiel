const { Client } = require('pg');

const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'gestion_taches',
    user: process.env.DB_USER || 'admin',
    password: process.env.DB_PASSWORD || 'password'
});


async function connectWithRetry(retries = 5, delay = 3000) {
    try {
        await client.connect();
        console.log(' Connecté à la base de données PostgreSQL');
    } catch (erreur) {
        console.error(`Erreur de connexion DB (tentative ${6 - retries}/5):`, erreur.message);
        
        if (retries > 0) {
            console.log(` Nouvelle tentative dans ${delay/1000} secondes...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return connectWithRetry(retries - 1, delay);
        } else {
            throw erreur;
        }
    }
}


connectWithRetry();


async function getTaches() {
    const result = await client.query('SELECT * FROM taches ORDER BY id DESC');
    return result.rows;
}

async function getTacheById(id) {
    const result = await client.query('SELECT * FROM taches WHERE id = $1', [id]);
    return result.rows[0];
}

async function createTache(texte) {
    const result = await client.query(
        'INSERT INTO taches (texte, termine) VALUES ($1, $2) RETURNING *',
        [texte, false]
    );
    return result.rows[0];
}

async function updateTache(id, { texte, termine }) {
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (texte !== undefined) {
        updates.push(`texte = $${paramCount}`);
        values.push(texte);
        paramCount++;
    }

    if (termine !== undefined) {
        updates.push(`termine = $${paramCount}`);
        values.push(termine);
        paramCount++;
    }

    if (updates.length === 0) {
        throw new Error('Aucune donnée à mettre à jour');
    }

    values.push(id);
    const query = `UPDATE taches SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    
    const result = await client.query(query, values);
    return result.rows[0];
}

async function deleteTache(id) {
    const result = await client.query('DELETE FROM taches WHERE id = $1 RETURNING *', [id]);
    return result.rowCount > 0;
}

module.exports = {
    getTaches,
    getTacheById,
    createTache,
    updateTache,
    deleteTache
};
