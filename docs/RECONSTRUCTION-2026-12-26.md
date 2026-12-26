# Compte rendu de reconstruction — 26 décembre 2026

## Résultat et limites

L'ancienne application Flutter a été remplacée sur `main` par un monorepo
React/Vite, Express et Prisma. Le remplacement du contenu distant a été fait
par force-push après accord explicite. Le dépôt GitHub lui-même n'a pas été
supprimé : la demande de suppression a reçu HTTP 403.

Commit du socle initial : `59db9b9`.
Commit de nettoyage TypeScript : `44aea52aab98d7ef99012b11736aa2946d3e7c13`.
Commit de la garde initiale : `fc7a637a31e8d11c20747df80cc285d23b403b11`.

Ce compte rendu documente ce qui a été exécuté ici. Il ne certifie ni les
décisions institutionnelles ni les pièces historiques.

## Récupération de l'ancien projet

Le contrôle des références distantes a trouvé quatre branches non-main encore
présentes :

| Branche distante | Commit observé | Contenu constaté |
| --- | --- | --- |
| `copilot/vscode-mpvdmt91-66fg` | `d12c89c11c2eed82a8df4c76844fc1bf51999a95` | Ancien projet Flutter, dossiers `lib`, `android`, `ios`, `web` |
| `copilot/vscode-mpvfj8hm-mctq` | `761821d425001af1c8e6939e4a1359006bd678a8` | Ancien projet Flutter, dossiers `lib`, `android`, `ios`, `web` |
| `fix/security-improvements` | `7be4278d83fd3d48c647ce0ec2cc7652146bfe13` | Ancien projet Flutter et améliorations sécurité |
| `trae/solo-agent-JsHC1p` | `fe4ef1b7c136dd1dc249b9115e00f0625217c0c7` | Ancien projet Flutter |

Description détaillée des deux branches Copilot : elles contiennent
principalement l'ancien monorepo Flutter, ainsi qu'un sous-répertoire
`ecclesiastes/` portant des documents techniques secondaires sur le système de
rapports. Les deux autres branches contiennent aussi l'application Flutter,
avec des variantes de vues, de services, d'authentification et de sécurité.

Ces références ne sont pas fusionnées automatiquement. Elles restent des
archives de récupération locale à examiner avant toute réutilisation de code.

Les branches ont été récupérées en lecture seule dans des références locales
`refs/remotes/recovery/*`. Elles permettent de retrouver une partie du code et
de l'historique antérieurs. Elles ne contiennent pas, selon la recherche de
noms effectuée dans ces arbres, les documents maîtres ECOS-DM ni les rapports
nommés dans les pièces jointes. Les sources remises dans la conversation
doivent donc être conservées séparément.

## État GitHub observé

Lecture effectuée le 26 décembre 2026 avec l'accès disponible :

- branches distantes : `main` et les quatre branches du tableau ci-dessus ;
- tags : aucun retourné ;
- pull requests : aucune retournée ;
- issues : aucune retournée ;
- releases : aucune retournée ;
- l'API de liste des webhooks et des secrets Actions a renvoyé HTTP 403.

Le 403 signifie que ces ressources n'étaient pas vérifiables avec cette
intégration. Il ne signifie pas qu'il n'existe aucun webhook ou secret. Aucun
secret n'a été lu ni modifié.

## Fichiers de référence inclus

- `docs/GARDE-POSTGRESQL.md` documente les verrous actuels et les conditions
  préalables à une future activation.
- `docs/CORRESPONDANCE-REFERENTIELS.md` décrit les pièces présentes et absentes.
- Le résumé de ECOS-DM-001 révision 5.4 dans ce dépôt n'est pas l'original
  complet.

ECOS-DM-002, ECOS-DM-CREATE-001, les décisions originales A1/D3/D4 et les
rapports M1–M3, Lot 2 et D-18 n'ont pas été fournis comme fichiers récupérables
dans les branches examinées. Leur absence de ce dépôt ne prouve pas qu'aucune
autre sauvegarde existe.

## Vérifications manuelles requises

Ces éléments ne sont pas contrôlables avec les droits actuels de l'intégration :

- **GitHub Settings → Webhooks** : vérifier les webhooks actifs.
- **GitHub Settings → Secrets and variables → Actions** : vérifier les secrets,
  sans les lire ou les exporter.
- **GitHub Settings → Security → Code security and analysis** : vérifier Secret
  Scanning, sa portée et son activation.
- **Branches protégées et règles Git** : vérifier si `main` ou les branches
  historiques doivent rester protégées.
- **Collaborateurs et équipes** : vérifier les droits après la reconstruction.

Les résultats manuels doivent être consignés comme preuve, avec date et auteur,
sans recopier de valeur secrète dans ce dépôt.

## Recommandations

1. Conserver les références de récupération jusqu'à validation complète de la
   reconstruction.
2. Restaurer ECOS-DM-001/002/CREATE-001 et les rapports historiques depuis toute
   sauvegarde locale, externe ou institutionnelle disponible.
3. Toute pièce restaurée doit être placée sous `docs/archive/` avec son SHA-256
   déclaré ou vérifié. Aucun résumé ne doit être présenté comme archive intégrale.
4. Ne réutiliser du code des branches Flutter qu'après inventaire, revue et
   conversion explicite de ses besoins vers le monorepo cible.
5. Ajouter toute décision institutionnelle uniquement à partir d'une pièce
   originale identifiable.
6. Ajouter les tests API, domaine et identité avant d'activer PostgreSQL.

## Vérifications techniques exécutées

Au socle initial, `npm install`, `npm run build`, `npm run typecheck`, les
routes `/api/health` et `/api/dashboard`, et le serveur Web ont été vérifiés.
Après ajout de la garde de configuration :

- `npm test` : 8 tests PASS au total — 1 test du domaine partagé et 7 tests
  API/configuration — 0 échec ;
- `npm run build` : PASS sur les trois workspaces ;
- `npm run typecheck` : PASS sur les trois workspaces ;
- démarrage de l'API compilée avec `NODE_ENV=production` et mode mémoire :
  refus immédiat avec `Memory persistence is forbidden in production`.

Les sorties ont été observées dans cette session. Aucun rapport de test signé
ou artefact de capture n'a été produit.

## Limites d'accès et contrôles de secrets

La liste des alertes secret scanning a répondu que Secret Scanning est
désactivé pour le dépôt. Aucun outil dédié au scan des fichiers modifiés n'était
disponible dans cette session ; aucune vérification n'est donc présentée comme
un scan secret complet.
