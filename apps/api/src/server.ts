import express, { type Express, type NextFunction, type Request, type Response } from "express";

export type PersistenceMode = "memory" | "prisma-selected";

export function createApp(persistenceMode: PersistenceMode = "memory"): Express {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_request, response) => {
    response.json({
      status: "ok",
      persistence: persistenceMode,
      postgresAuthorized: false
    });
  });

  app.get("/api/dashboard", (_request, response) => {
    response.json({
      mode: persistenceMode,
      status: "demo",
      indicators: [
        { label: "Entités", value: "NON VÉRIFIÉ", state: "unavailable" },
        { label: "Membres", value: "NON VÉRIFIÉ", state: "unavailable" },
        { label: "Activités", value: "NON VÉRIFIÉ", state: "unavailable" },
        { label: "Rapports", value: "NON VÉRIFIÉ", state: "unavailable" }
      ]
    });
  });

  app.get("/api/members/directory", (_request, response) => {
    response.status(403).json({
      code: "IDENTITY_REVIEW_POLICY_UNCONFIGURED",
      message: "Annuaire membre indisponible jusqu'à configuration de la politique d'identité."
    });
  });

  app.get("/api/entities", (_request, response) => {
    response.status(503).json({
      code: "PERSISTENCE_NOT_AUTHORIZED",
      message: "Le référentiel institutionnel ne doit pas être lu depuis une persistance non autorisée."
    });
  });

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    const message = error instanceof Error ? error.message : "Erreur interne";
    response.status(500).json({ code: "INTERNAL_ERROR", message });
  });

  return app;
}

const persistenceMode = process.env.PERSISTENCE_MODE === "prisma-selected"
  ? "prisma-selected"
  : "memory";

const port = Number(process.env.API_PORT ?? 3001);
const app = createApp(persistenceMode);
app.listen(port, () => {
  console.log(`Ecclésiaste API listening on http://localhost:${port} (${persistenceMode})`);
});
