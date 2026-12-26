import { loadConfig } from "./config.js";
import { createApp } from "./app.js";

const config = loadConfig(process.env);
const app = createApp(config.persistenceMode);
app.listen(config.port, () => {
  console.log(
    `Ecclésiaste API listening on http://localhost:${config.port} (${config.persistenceMode}, ${config.environment})`
  );
});
