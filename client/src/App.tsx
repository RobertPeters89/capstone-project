import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("loading...");
  const [dbStatus, setDbStatus] = useState("loading...");

  useEffect(() => {
    async function checkServer() {
      try {
        const response = await fetch("/api/health");

        if (!response.ok) {
          throw new Error("Server answers with error");
        }

        const data = await response.json();

        setStatus("ok");
        setDbStatus(data.db);
      } catch {
        setStatus("error");
        setDbStatus("unknown");
      }
    }

    checkServer();
  }, []);

  return (
    <main>
      <h1>Aura Grind</h1>
      <p>Server: {status}</p>
      <p>Datenbank: {dbStatus}</p>
    </main>
  );
}
