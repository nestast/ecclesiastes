import { useEffect, useState } from "react";

type Space = {
  id: string;
  label: string;
  icon: string;
  description: string;
};

type DashboardResponse = {
  mode: "memory" | "prisma-selected";
  status: "demo" | "ready";
  indicators: Array<{ label: string; value: number | string; state: "available" | "unavailable" }>;
};

const spaces: Space[] = [
  { id: "dashboard", label: "Tableau de bord", icon: "▦", description: "Indicateurs institutionnels" },
  { id: "my-space", label: "Mon espace", icon: "◉", description: "Profil et contexte actif" },
  { id: "communications", label: "Communications", icon: "✉", description: "Annonces et notifications" },
  { id: "activities", label: "Activités", icon: "◷", description: "Événements et programmes" },
  { id: "reports", label: "Rapports", icon: "≡", description: "Soumission et pilotage" },
  { id: "documents", label: "Bibliothèque", icon: "▤", description: "GED et archivage" },
  { id: "organization", label: "Organisation", icon: "⌂", description: "Entités et commissions" },
  { id: "governance", label: "Gouvernance", icon: "◇", description: "Mandats et actes" }
];

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((response) => response.json())
      .then(setDashboard)
      .catch(() => setDashboard(null));
  }, []);

  const activeSpace = spaces.find((space) => space.id === active) ?? spaces[0];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">E</span>
          <div>
            <strong>Ecclésiaste OS</strong>
            <span>DCGD V11</span>
          </div>
        </div>
        <nav aria-label="Espaces principaux">
          {spaces.map((space) => (
            <button
              key={space.id}
              className={active === space.id ? "nav-item active" : "nav-item"}
              onClick={() => setActive(space.id)}
              type="button"
            >
              <span className="nav-icon" aria-hidden="true">{space.icon}</span>
              <span>{space.label}</span>
            </button>
          ))}
        </nav>
        <div className="persistence-lock">
          <span className="status-dot" />
          Persistance non activée
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">Église de Jésus-Christ des Saints des derniers jours</p>
            <h1>{activeSpace.label}</h1>
          </div>
          <button className="profile" type="button" aria-label="Ouvrir mon profil">
            <span>MN</span>
            Mon compte
          </button>
        </header>

        <section className="content">
          {active === "dashboard" ? (
            <>
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Vue institutionnelle</p>
                  <h2>Activité globale</h2>
                </div>
                <button className="primary" type="button">Générer un rapport</button>
              </div>

              <div className="indicators">
                {(dashboard?.indicators ?? [
                  { label: "Entités", value: "NON VÉRIFIÉ", state: "unavailable" },
                  { label: "Membres", value: "NON VÉRIFIÉ", state: "unavailable" },
                  { label: "Activités", value: "NON VÉRIFIÉ", state: "unavailable" },
                  { label: "Rapports", value: "NON VÉRIFIÉ", state: "unavailable" }
                ]).map((indicator) => (
                  <article className="indicator-card" key={indicator.label}>
                    <span>{indicator.label}</span>
                    <strong>{indicator.value}</strong>
                    <small>{indicator.state === "available" ? "Données disponibles" : "Source non vérifiée"}</small>
                  </article>
                ))}
              </div>

              <div className="dashboard-grid">
                <article className="panel organization-panel">
                  <div className="panel-title">
                    <div>
                      <p className="eyebrow">Organisation</p>
                      <h3>Les six niveaux</h3>
                    </div>
                    <button type="button">Voir l’organigramme</button>
                  </div>
                  <div className="hierarchy">
                    {["Internationale", "Territoriale", "Régionale", "Champ apostolique", "District", "Communauté"].map((level, index) => (
                      <div className="level-row" key={level}>
                        <span>{index + 1}</span>
                        <div>
                          <strong>{level}</strong>
                          <small>État à confirmer</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="panel">
                  <div className="panel-title">
                    <div>
                      <p className="eyebrow">Gouvernance</p>
                      <h3>Alertes actives</h3>
                    </div>
                  </div>
                  <div className="alert-list">
                    <div><span className="alert-dot critical" /><div><strong>Identité non vérifiée</strong><small>Politique fail-closed active</small></div></div>
                    <div><span className="alert-dot warning" /><div><strong>Persistance PostgreSQL</strong><small>Aucune autorisation accordée</small></div></div>
                    <div><span className="alert-dot neutral" /><div><strong>Rapports D-18</strong><small>Validation en attente de pièces</small></div></div>
                  </div>
                </article>
              </div>
            </>
          ) : (
            <article className="space-placeholder">
              <span className="placeholder-icon">{activeSpace.icon}</span>
              <p className="eyebrow">Espace fonctionnel</p>
              <h2>{activeSpace.label}</h2>
              <p>{activeSpace.description}</p>
              <div className="notice">Fonctionnalité à construire selon les exigences approuvées.</div>
            </article>
          )}
        </section>
      </main>
    </div>
  );
}
