# Résumé non intégral — ECOS-DM-001, révision 5.4

> **Avertissement :** ce fichier est un résumé de reconstruction, pas le
> document maître ECOS-DM-001 intégral. Il ne remplace ni une archive officielle
> ni les sources jointes. Les sources originales n'ont pas été retrouvées dans
> le dépôt ni dans les branches de récupération examinées ; leur présence dans
> d'autres emplacements n'a pas été vérifiée.

## Statut

Résumé documentaire de travail uniquement. Cette reconstruction conserve les réserves documentaires :

- aucune modification PostgreSQL ou migration n'est effectuée ;
- aucune autorisation institutionnelle n'est présumée ;
- `IDENTITY_REVIEW_POLICY_UNCONFIGURED` reste fail-closed ;
- les annexes sources jointes restent à conserver comme pièces séparées ;
- l'état courant du dépôt est remplacé sans certificat d'intégrité.

## Architecture du nouveau dépôt

- `apps/web` : React, TypeScript et Vite
- `apps/api` : Node.js, Express et TypeScript
- `packages/shared-domain` : contrats métier partagés
- `apps/api/prisma` : modèle documentaire Prisma, non exécuté

## Socle interface

Le frontend présente les huit espaces principaux : Tableau de bord, Mon espace,
Communications, Activités, Rapports, Bibliothèque, Organisation et Gouvernance.

Les compteurs institutionnels ne présentent jamais une valeur numérique lorsqu'une
source n'est pas vérifiée. Les données démonstratives sont clairement qualifiées.

## Sécurité

La séparation Person / Member / AppUser est conservée dans le domaine partagé.
L'annuaire membre et les entités restent protégés jusqu'à levée des autorisations.
