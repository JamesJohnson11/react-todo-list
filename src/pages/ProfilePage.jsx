import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

function ProfilePage() {
  const { email, token } = useAuth();
  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    username: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: "0",
          limit: "99",
        });

        const response = await fetch(`/api/tasks?${params.toString()}`, {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        });

        if (response.status === 401) {
          throw new Error("Unauthorized");
        }

        if (!response.ok) {
          throw new Error("Failed to fetch todos");
        }

        const todos = await response.json();

        // Calculate statistics
        const total = todos.tasks.length;
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;
        const username = todos.tasks[0]?.User?.name || "Guest";

        setTodoStats({ total, completed, active, username });
      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const percentageCompleted =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  const percentageOutstanding =
    todoStats.total > 0
      ? Math.round((todoStats.active / todoStats.total) * 100)
      : 0;

  return (
    <div>
      <h2>Your Profile</h2>
      <p>
        User, {todoStats.username}, logged in under {email || "Not available"}.
      </p>

      <h3>Your Todo Stats</h3>
      {loading && <p>Loading statistics...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && (
        <div>
          <p>Total tasks: {todoStats.total}</p>
          <p>Completed tasks: {todoStats.completed}</p>
          <p>Active tasks: {todoStats.active}</p>
          {todoStats.total > 0 && (
            <p>Percentage of Tasks Completed: {percentageCompleted}%</p>
          )}
          {todoStats.total > 0 && (
            <p>Percentage of Tasks Outstanding: {percentageOutstanding}%</p>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
