# Correspondance avec les référentiels

## Sources disponibles dans cette reconstruction

Les pièces remises dans la conversation étaient :

- ECOS-DM-001, révision 5.4, comme spécification documentaire de référence ;
- ECOS-DM-001, révision 5.3, comme révision antérieure.

Le document `ECOS-DM-001_DOCUMENT_MAITRE_ECCLESIASTE_OS_DCGD_V11_REV5.4.md`
dans ce dépôt est un résumé de reconstruction, et non une copie intégrale ou
une archive certifiée de la pièce jointe. Il ne remplace ni les sources
historiques ni les décisions officielles.

ECOS-DM-002 et ECOS-DM-CREATE-001 n'ont pas été fournis dans les pièces
disponibles ici. Leur contenu et leur statut d'approbation ne sont donc pas
confirmés. Ils ne sont ni reproduits ni interprétés par le code.

## Principes traduits dans le socle

| Référentiel | Principe | Traduction actuelle |
| --- | --- | --- |
| ECOS-DM-001 § 1.2.2 | Huit espaces de référence | Navigation Web avec huit entrées |
| ECOS-DM-001 § 6.2 | Person / Member / AppUser distincts | Modèles distincts dans le schéma Prisma de travail |
| ECOS-DM-001 § 2.4, 2.8 | A17 et persistance non autorisées | Aucun adaptateur Prisma, connexion ou script de migration |
| ECOS-DM-001 § 2.5 | Revue d'identité fail-closed | Endpoint annuaire renvoie un refus explicite |
| ECOS-DM-001 § 7 | Palette et six niveaux | Présentation initiale et six catégories visibles |
| ECOS-DM-001 § 0.3 | États de preuve distincts | Données sans preuve affichées NON VÉRIFIÉ |

Cette table décrit une correspondance partielle du socle ; elle ne certifie
pas l'implémentation fonctionnelle des exigences.

## Garde-fous fail-closed ajoutés au domaine

Le package `@ecclesiaste/shared-domain` expose désormais les cinq politiques
historiquement nommées comme non configurées, avec l'état `UNCONFIGURED` figé.
Un test vérifie que cet état ne peut pas être considéré comme approuvé au
démarrage ou par la simple présence du code. Ces constantes ne remplacent pas
une décision institutionnelle originale.
