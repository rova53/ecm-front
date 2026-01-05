# Comptes de Test

## Comptes disponibles pour tester l'authentification

| Email | Mot de passe | Nom | Description |
|-------|--------------|-----|-------------|
| test@example.com | Test123 | Jean Dupont | Compte utilisateur standard |
| admin@example.com | Admin123 | Marie Admin | Compte administrateur |
| demo@example.com | Demo123 | Pierre Demo | Compte de démonstration |

## Utilisation

1. Allez sur la page de connexion : `/login`
2. Utilisez l'un des comptes ci-dessus
3. Vous serez redirigé vers votre espace compte

## Fonctionnalités testables

- ✅ Connexion avec validation des identifiants
- ✅ Redirection après connexion
- ✅ Persistance de la session (localStorage)
- ✅ Déconnexion
- ✅ Routes protégées (redirection si non connecté)
- ✅ Affichage du profil utilisateur
- ✅ Menu utilisateur avec avatar

## Inscription

L'inscription est disponible mais les emails des comptes de test ci-dessus sont déjà "pris". Vous pouvez créer un nouveau compte avec n'importe quel autre email.

**Critères de mot de passe :**
- Minimum 8 caractères
- Au moins une majuscule
- Au moins une minuscule
- Au moins un chiffre

## Notes techniques

- Les comptes sont définis dans `src/lib/mock-users.ts`
- L'authentification est simulée (pas d'API réelle)
- Les données sont stockées dans le localStorage du navigateur
- Pour réinitialiser : effacer le localStorage ou se déconnecter
