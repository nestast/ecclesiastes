# Garde PostgreSQL

## État actuel

PostgreSQL n'est pas utilisé par l'application. `apps/api/prisma/schema.prisma`
est un modèle de travail seulement : le serveur n'instancie pas Prisma Client,
et aucune migration, génération ou connexion n'est lancée.

Le serveur démarre uniquement avec `PERSISTENCE_MODE=memory` en développement
ou en test. Le mode mémoire est refusé en staging et en production.
`PERSISTENCE_MODE=prisma-selected` est refusé partout tant qu'un adaptateur
persistant n'est pas implémenté.

La présence de `DATABASE_URL` dans `.env.example` ne constitue ni une
autorisation ni une activation. Il ne faut pas ajouter de vraies valeurs à ce
fichier.

## Contrôle vérifiable

```sh
npm test
```

Les tests de `apps/api/src/config.test.ts` vérifient le refus du mode mémoire
en staging/production et le refus du mode Prisma non implémenté.

## Conditions préalables à une future activation

Une modification de code et une autorisation distincte sont nécessaires.
Avant toute connexion ou écriture, obtenir une autorisation explicite couvrant
au minimum l'environnement, le serveur, la base, le schéma, le rôle SQL, les
opérations et scripts, les données, la sauvegarde/restauration, le rollback,
l'exécutant, le témoin, les conditions d'arrêt et la preuve de clôture.

Après autorisation seulement : implémenter et réviser l'adaptateur, documenter
la configuration sans publier de secrets, vérifier le refus sans autorisation,
puis exécuter les opérations explicitement couvertes. Une variable
d'environnement ou un changement de mode n'accorde jamais cette autorisation.

Ne pas exécuter `prisma migrate`, `db push`, seed, reset ou toute écriture sur
PostgreSQL au titre de ce document.
