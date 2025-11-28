const API_URL = '/api';

document.addEventListener('DOMContentLoaded', chargerTaches);

async function chargerTaches() {
    try {
        const response = await fetch(`${API_URL}/taches`);
        const taches = await response.json();
        afficherTaches(taches);
        mettreAJourStatistiques(taches);
    } catch (erreur) {
        console.error('Erreur:', erreur);
    }
}

async function ajouterTache() {
    const input = document.getElementById('nouvelleTache');
    const texte = input.value.trim();

    if (!texte) return;

    try {
        const response = await fetch(`${API_URL}/taches`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ texte })
        });

        if (response.ok) {
            input.value = '';
            chargerTaches();
        }
    } catch (erreur) {
        console.error('Erreur:', erreur);
    }
}

async function toggleTache(id, termine) {
    try {
        await fetch(`${API_URL}/taches/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ termine: !termine })
        });
        chargerTaches();
    } catch (erreur) {
        console.error('Erreur:', erreur);
    }
}

async function supprimerTache(id) {
    try {
        await fetch(`${API_URL}/taches/${id}`, {
            method: 'DELETE'
        });
        chargerTaches();
    } catch (erreur) {
        console.error('Erreur:', erreur);
    }
}

function afficherTaches(taches) {
    const liste = document.getElementById('listeTaches');
    liste.innerHTML = '';

    taches.forEach(tache => {
        const li = document.createElement('li');
        li.className = `tache ${tache.termine ? 'terminee' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${tache.termine ? 'checked' : ''} 
                   onchange="toggleTache(${tache.id}, ${tache.termine})">
            <span class="texte-tache">${tache.texte}</span>
            <button class="supprimer" onclick="supprimerTache(${tache.id})">Supprimer</button>
        `;

        liste.appendChild(li);
    });
}

function mettreAJourStatistiques(taches) {
    const total = taches.length;
    const terminees = taches.filter(t => t.termine).length;
    const actives = total - terminees;

    document.getElementById('total').textContent = total;
    document.getElementById('actives').textContent = actives;
    document.getElementById('terminees').textContent = terminees;
}

function filtrerTaches(filtre) {
    chargerTaches(); 
}

document.getElementById('nouvelleTache').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        ajouterTache();
    }
});
