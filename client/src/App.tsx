import WeekPage from "./pages/WeekPage";
import ProgressPage from "./pages/ProgressPage";
import LoginPage from "./pages/LoginPage";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import WorkoutListPage from "./pages/WorkoutListPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<WeekPage />} />
        <Route path="/workouts" element={<WorkoutListPage />} />
        <Route path="/progress" element={<ProgressPage />} />
      </Route>
    </Routes>
  );
}
