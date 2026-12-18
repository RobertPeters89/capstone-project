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
      <p className="page-description">
        Aura Grind is your fitness tracker. Plan your training week, log your
        exercises with sets, reps and weight, and follow your progress in a
        chart. Log in with your GitHub account to start. Every user only sees
        their own data.
      </p>
      <button type="button" onClick={handleLogin}>
        Login with GitHub
      </button>
    </main>
  );
}
