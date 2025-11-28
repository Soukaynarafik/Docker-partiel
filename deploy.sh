#!/bin/bash

echo "Déploiement de l'application Gestionnaire de Tâches..."
echo "Construction des images Docker..."

docker compose down

docker compose up -d --build

echo "Attente du démarrage des services..."
sleep 10
echo "Vérification du statut des conteneurs..."
docker compose ps

sleep 10

echo "Test de l'API..."
curl -s http://localhost/api/health || echo "L'API n'est pas encore prête"

echo "Déploiement terminé!"
echo ""
echo "Frontend: http://localhost"
echo "API Backend: http://localhost/api"
echo "Health Check: http://localhost/api/health"
echo ""
echo "Commandes utiles:"
echo "   docker compose logs"          # Voir les logs
echo "   docker compose down"          # Arrêter l'application
echo "   docker compose restart"       # Redémarrer l'application
