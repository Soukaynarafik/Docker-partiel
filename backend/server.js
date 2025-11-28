const express = require('express');
const cors = require('cors');
const { getTaches, getTacheById, createTache, updateTache, deleteTache } = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());
app.use(express.static('public'));


app.get('/api/taches', async (req, res) => {
    try {
        const taches = await getTaches();
        res.json(taches);
    } catch (erreur) {
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

app.get('/api/taches/:id', async (req, res) => {
    try {
        const tache = await getTacheById(req.params.id);
        if (!tache) {
            return res.status(404).json({ erreur: 'Tâche non trouvée' });
        }
        res.json(tache);
    } catch (erreur) {
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

app.post('/api/taches', async (req, res) => {
    try {
        const { texte } = req.body;
        if (!texte) {
            return res.status(400).json({ erreur: 'Le texte est requis' });
        }
        const nouvelleTache = await createTache(texte);
        res.status(201).json(nouvelleTache);
    } catch (erreur) {
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

app.put('/api/taches/:id', async (req, res) => {
    try {
        const { texte, termine } = req.body;
        const tacheModifiee = await updateTache(req.params.id, { texte, termine });
        if (!tacheModifiee) {
            return res.status(404).json({ erreur: 'Tâche non trouvée' });
        }
        res.json(tacheModifiee);
    } catch (erreur) {
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});

app.delete('/api/taches/:id', async (req, res) => {
    try {
        const supprime = await deleteTache(req.params.id);
        if (!supprime) {
            return res.status(404).json({ erreur: 'Tâche non trouvée' });
        }
        res.status(204).send();
    } catch (erreur) {
        res.status(500).json({ erreur: 'Erreur serveur' });
    }
});


app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'API en fonctionnement' });
});


app.get('/', (req, res) => {
    res.json({ 
        message: 'API Gestionnaire de Tâches', 
        version: '1.0.0',
        endpoints: [
            'GET /api/taches',
            'POST /api/taches',
            'PUT /api/taches/:id',
            'DELETE /api/taches/:id'
        ]
    });
});


app.listen(PORT, '0.0.0.0', () => {
    console.log(` Serveur démarré sur le port ${PORT}`);
    console.log(` Health check: http://0.0.0.0:${PORT}/health`);
});
