import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../api/authClient";

export default function Navbar() {
  const { data: session } = authClient.useSession();
  const navigate = useNavigate();

  async function handleLogout() {
    const { error } = await authClient.signOut();

    if (error) {
      console.error("Logout failed", error);
      return;
    }

    await navigate("/login", { replace: true });
  }

  return (
    <nav>
      <Link to="/">Week Plan</Link>
      <Link to="/workouts">My Workouts</Link>
      <Link to="/progress">Progress</Link>

      <div>
        <img
          src={session?.user.image ?? undefined}
          alt=""
          width="32"
          height="32"
        />
        <span>{session?.user.name}</span>
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
