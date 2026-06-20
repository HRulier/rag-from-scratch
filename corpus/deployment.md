# Déploiement

## Déployer une application

Lance `nimbus deploy` depuis la racine du projet. Nimbus construit l'application
dans un conteneur isolé, puis met le résultat en ligne sur une URL de
prévisualisation unique. Chaque push sur la branche principale déclenche
automatiquement un déploiement de production si l'intégration Git est activée.

## Variables d'environnement

Les variables d'environnement se définissent dans le tableau de bord
(Paramètres → Environnement) ou via `nimbus env add CLE valeur`. Les variables
préfixées par `PUBLIC_` sont injectées côté client ; toutes les autres restent
côté serveur uniquement. Une modification de variable nécessite un nouveau
déploiement pour prendre effet.

## Rollback

Si un déploiement casse la production, tu peux revenir à la version précédente
en un clic depuis l'onglet Déploiements, bouton « Restaurer ». Le rollback est
instantané car les anciennes versions restent disponibles pendant 30 jours.
