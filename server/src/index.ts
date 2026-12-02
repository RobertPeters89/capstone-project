import express from "express";

const app = express();
const PORT = 3000;

app.get("/api/health", (request, response) => {
  response.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});
