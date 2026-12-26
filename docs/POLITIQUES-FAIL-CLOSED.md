# Politiques institutionnelles fail-closed

## État courant

Les cinq clés ci-dessous sont définies dans
`packages/shared-domain/src/policies.ts`. Leur valeur initiale est
`UNCONFIGURED`, l'objet est gelé, et `isFailClosed()` ne traite pas cet état
comme approuvé. Le test `packages/shared-domain/src/policies.test.ts` vérifie
que chaque politique reste non configurée.

| Clé code | Domaine | Comportement tant que non configurée |
| --- | --- | --- |
| `IDENTITY_REVIEW_POLICY_UNCONFIGURED` | Vérification et rapprochement des identités | Refuser toute association ou validation automatique |
| `ORDINATION_POLICY_UNCONFIGURED` | Ordination | Refuser toute transition d'ordination |
| `MANDATE_AUTHORITY_UNCONFIGURED` | Autorité des mandats | Refuser la création ou validation d'un mandat |
| `REPORT_VALIDATION/REJECTION_AUTHORITY_UNCONFIGURED` | Validation/rejet de rapports | Refuser validation et rejet |
| `WORKFLOW_APPROVAL_AUTHORITY_UNCONFIGURED` | Approbation des workflows | Refuser toute approbation |

Le statut est une garde du code et un état de référence ; il n'est pas une
décision institutionnelle, une matrice RBAC/ABAC, ni une preuve qu'un parcours
complet a été audité. Les endpoints sensibles doivent continuer d'appliquer
leurs refus explicites.

## Modèle Prisma

`apps/api/prisma/schema.prisma` définit `InstitutionalPolicy` avec un état
`UNCONFIGURED` par défaut. L'enum de statut ne permet actuellement aucune autre
valeur : le schéma ne peut donc pas exprimer une politique approuvée. Le champ
d'identité de `Person` reste également `UNVERIFIED` par défaut. Ces éléments
sont des garde-fous de modèle, sans table réelle tant qu'aucune migration n'a
été autorisée et exécutée.

L'absence d'une ligne de configuration doit être interprétée comme
`UNCONFIGURED`. Une évolution vers des états configurés nécessitera une
modification du schéma, une décision institutionnelle et une autorisation
distincte avant toute migration ou persistance.

## Implémentation exacte dans le schéma Prisma

- Chemin : `apps/api/prisma/schema.prisma`
- Enum des clés : `InstitutionalPolicyKey`
- Enum du statut : `InstitutionalPolicyStatus`
- Valeur autorisée du statut actuel : uniquement `UNCONFIGURED`
- Modèle : `InstitutionalPolicy`
- Champ discriminant : `key`
- Contrainte : `key @unique`
- Défaut : `status @default(UNCONFIGURED)`

Le modèle est documentaire tant qu'aucune migration n'a été autorisée et
appliquée. Aucun script Prisma ne doit être exécuté sur une base distante pour
créer ou modifier ce modèle.

## Utilisation dans le code

- Déclarations : `packages/shared-domain/src/policies.ts`
- Objet gelé : `failClosedPolicies`
- Garde partagée : `isFailClosed()`
- Test : `packages/shared-domain/src/policies.test.ts`
- Endpoint d'identité : `apps/api/src/app.ts`, avec le refus
  `IDENTITY_REVIEW_POLICY_UNCONFIGURED`

À ce jour, les autres trois politiques ne sont pas reliées à des endpoints
métier complets. Leur présence dans le domaine et le schéma constitue une
convention de refus, pas une implémentation complète des workflows concernés.

Le mot « fail-closed » dans le nom des clés ne doit pas être interprété comme
une protection exhaustive de toutes les routes. Chaque nouveau endpoint ou
workflow doit appeler une vérification explicite et avoir des tests positifs
et négatifs avant qu'une capacité ne soit annoncée.

## Configurer après décision

Ne pas changer une constante, créer une ligne configurée ou modifier le schéma
pour contourner les refus. Une politique ne pourra être considérée que suite à :

1. une décision institutionnelle originale, identifiable, datée et dans le bon
   périmètre, définissant les autorités et les règles ;
2. une autorisation technique distincte si une persistance ou une migration
   est nécessaire ;
3. l'implémentation côté serveur, le contrôle de périmètre et la traçabilité ;
4. des tests de refus par défaut, d'accès autorisé, de refus hors périmètre et
   de configuration absente/invalide ;
5. une revue et une preuve de recette applicables.

À ce jour, les politiques restent toutes `UNCONFIGURED`. Aucun de ces
prérequis ne peut être remplacé par ce document.
