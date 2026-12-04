import { authClient } from "../api/authClient";

export default function LoginPage() {
  async function handleLogin() {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/",
    });
  }

  return (
    <main>
      <h1>Aura Grind</h1>
      <button type="button" onClick={handleLogin}>
        Login with GitHub
      </button>
    </main>
  );
}
