const runtimeEnvironments = ["development", "test", "staging", "production"] as const;

export type RuntimeEnvironment = (typeof runtimeEnvironments)[number];

export interface AppConfig {
  environment: RuntimeEnvironment;
  persistenceMode: "memory";
  port: number;
}

function isRuntimeEnvironment(value: string): value is RuntimeEnvironment {
  return runtimeEnvironments.some((environment) => environment === value);
}

export function loadConfig(env: NodeJS.ProcessEnv): AppConfig {
  const rawEnvironment = env.NODE_ENV ?? "development";
  if (!isRuntimeEnvironment(rawEnvironment)) {
    throw new Error(`Unsupported NODE_ENV: ${rawEnvironment}`);
  }

  const environment = rawEnvironment;
  const persistenceMode = env.PERSISTENCE_MODE ?? "memory";

  if (persistenceMode !== "memory") {
    throw new Error(
      "Prisma persistence is not implemented. Do not set PERSISTENCE_MODE=prisma-selected."
    );
  }

  if (environment === "production" || environment === "staging") {
    throw new Error(
      `Memory persistence is forbidden in ${environment}. Configure an authorized persistent adapter before startup.`
    );
  }

  const port = Number(env.API_PORT ?? 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("API_PORT must be an integer between 1 and 65535.");
  }

  return { environment, persistenceMode, port };
}
