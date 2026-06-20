# Authentification et comptes

## Réinitialiser son mot de passe

Si tu as oublié ton mot de passe, va sur la page de connexion et clique sur
« Mot de passe oublié ». Tu recevras un email avec un lien valable 30 minutes.
Le lien ne peut être utilisé qu'une seule fois. Si l'email n'arrive pas,
vérifie tes spams puis réessaie ; un nouveau lien invalide le précédent.

## Authentification à deux facteurs (2FA)

Nimbus supporte la 2FA par application TOTP (Google Authenticator, Authy).
Active-la dans Paramètres → Sécurité. À l'activation, tu reçois dix codes de
secours : note-les, ce sont les seuls moyens de te connecter si tu perds ton
téléphone. La 2FA par SMS n'est pas supportée pour des raisons de sécurité.

## Clés API

Les clés API se créent dans Paramètres → API. Une clé n'est affichée qu'une
seule fois au moment de sa création. Une clé compromise doit être révoquée
immédiatement ; la révocation prend effet en moins de dix secondes sur toute
l'infrastructure.
