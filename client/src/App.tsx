import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("lädt ...");

  useEffect(() => {
    async function checkServer() {
      try {
        const response = await fetch("/api/health");

        if (!response.ok) {
          setStatus("Fehler");
          return;
        }

        const data = await response.json();

        if (data.ok === true) {
          setStatus("ok");
        } else {
          setStatus("Fehler");
        }
      } catch {
        setStatus("nicht erreichbar");
      }
    }

    checkServer();
  }, []);

  return (
    <main>
      <h1>Aura Grind</h1>
      <p>Server: {status}</p>
    </main>
  );
}
