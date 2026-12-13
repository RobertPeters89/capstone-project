import "dotenv/config";
import { app } from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
