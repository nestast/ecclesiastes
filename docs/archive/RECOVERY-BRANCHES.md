# Archives Git de récupération

Les quatre branches suivantes restent disponibles sur le remote et comme
références locales `refs/remotes/recovery/*`. Elles ne sont pas fusionnées dans
`main` et ne sont pas considérées comme une validation des anciens documents.

| Branche distante | Commit observé | Date du commit | Contenu identifiable | Décision |
| --- | --- | --- | --- | --- | --- |
| `copilot/vscode-mpvdmt91-66fg` | `d12c89c11c2eed82a8df4c76844fc1bf51999a95` | 2026-06-01 16:42 +01:00 | Application Flutter complète, plus un sous-répertoire `ecclesiastes/` avec CHECKLIST, COMPLETION_REPORT, FINAL_SUMMARY, INTEGRATION_GUIDE et documents du système de rapports | Conserver pour récupération ; ne pas fusionner |
| `copilot/vscode-mpvfj8hm-mctq` | `761821d425001af1c8e6939e4a1359006bd678a8` | 2026-06-01 17:35 +01:00 | Application Flutter complète et sous-répertoire secondaire de rapports | Conserver pour récupération ; ne pas fusionner |
| `fix/security-improvements` | `7be4278d83fd3d48c647ce0ec2cc7652146bfe13` | 2026-05-25 22:20 +02:00 | Application Flutter avec `SessionService`, améliorations d'authentification et de sécurité | Conserver pour récupération ; ne pas fusionner |
| `trae/solo-agent-JsHC1p` | `fe4ef1b7c136dd1dc249b9115e00f0625217c0c7` | 2026-05-26 09:27 +02:00 | Application Flutter et variantes de vues/services | Conserver pour récupération ; ne pas fusionner |

## Décision de conservation

Conserver les quatre branches distantes et leurs références locales sous
`refs/remotes/recovery/*` comme sources de récupération. Ne pas fusionner leur
contenu dans `main` ni supprimer ces références avant une revue et une décision
distinctes. Elles contiennent de l'ancien code Flutter ; elles ne constituent
pas une sauvegarde complète certifiée du projet ou de ses documents.

Les documents maîtres ECOS-DM et les rapports historiques M1–M3, Lot 2, D3/D4
et D-18 n'ont pas été identifiés parmi les chemins des arbres examinés. Cette
recherche ne couvre pas les disques, répertoires ou sauvegardes externes au
dépôt.

## Comment consulter ces branches

Mettre à jour les références distantes :

```sh
git fetch origin \
  refs/heads/copilot/vscode-mpvdmt91-66fg:refs/remotes/recovery/copilot-vscode-mpvdmt91 \
  refs/heads/copilot/vscode-mpvfj8hm-mctq:refs/remotes/recovery/copilot-vscode-mpvfj8hm \
  refs/heads/fix/security-improvements:refs/remotes/recovery/fix-security-improvements \
  refs/heads/trae/solo-agent-JsHC1p:refs/remotes/recovery/trae-solo-agent
```

Consulter l'historique et les fichiers sans changer la branche de travail :

```sh
git log --oneline refs/remotes/recovery/copilot-vscode-mpvdmt91
git ls-tree -r --name-only refs/remotes/recovery/copilot-vscode-mpvdmt91
git show refs/remotes/recovery/copilot-vscode-mpvdmt91:README.md
```

Remplacer la dernière partie de chaque commande par l'une des références du
tableau pour examiner une autre branche. Pour extraire une branche sans
modifier le checkout courant, utiliser `git archive` vers un dossier de
récupération dédié, puis examiner ces fichiers en lecture seule. Éviter
`git checkout` ou `git switch` dans le worktree actif.

Toute pièce historique retrouvée ultérieurement doit être enregistrée avec son
emplacement, sa source et son empreinte SHA-256 vérifiée.
