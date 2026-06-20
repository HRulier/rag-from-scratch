# Dépannage

## Le build échoue

Si `nimbus deploy` échoue à l'étape de build, consulte les logs dans l'onglet
Déploiements. La cause la plus fréquente est une version de Node incompatible :
précise la version voulue dans `nimbus.json` avec le champ `nodeVersion`. Par
défaut, Nimbus utilise la dernière version LTS.

## Le site renvoie une erreur 502

Une erreur 502 signifie que l'application a planté au démarrage. Vérifie que le
port d'écoute correspond à la variable `PORT` fournie par Nimbus : ton serveur
doit écouter sur `process.env.PORT`, pas sur un port codé en dur.

## Le domaine personnalisé ne fonctionne pas

Après avoir ajouté un domaine, il faut configurer un enregistrement CNAME chez
ton registrar pointant vers `cname.nimbus.app`. La propagation DNS peut prendre
jusqu'à 24 heures. Tant qu'elle n'est pas terminée, le certificat TLS ne peut
pas être émis et le site affiche un avertissement de sécurité.
