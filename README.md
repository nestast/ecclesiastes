# Ecclésiaste OS DCGD V11

Monorepo React/Vite, Express et Prisma pour la plateforme Ecclésiaste OS.

## État

- L'application utilise actuellement le mode de persistance `memory`.
- PostgreSQL n'est pas activé et aucune migration n'est exécutée.
- Les écrans affichent des données de démonstration jusqu'à la levée des arbitrages et autorisations.
- Les politiques d'identité sensibles restent en mode fail-closed.

## Commandes

```bash
npm install
npm run dev
npm run build
npm run typecheck
```

Le frontend est servi sur `http://localhost:5173` et l'API sur `http://localhost:3001`.
