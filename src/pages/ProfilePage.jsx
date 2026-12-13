import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";

function ProfilePage() {
  const { email, token } = useAuth();
  const [todoStats, setTodoStats] = useState({
    totalTodos: 0,
    completedTodos: 0,
    activeTodos: 0,
    username: "",
    mediumPriorityTodos: 0,
    highPriorityTodos: 0,
    lowPriorityTodos: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError("");

        const options = {
          method: "GET",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        };

        const response = await fetch("/api/tasks", options);

        if (response.status === 401) {
          throw new Error(
            "Unauthorized access: User not authorized to view this page.",
          );
        }

        if (!response.ok) {
          throw new Error("Failed to fetch todo task list");
        }

        const todos = await response.json();
        const totalTodos = todos.tasks.length;
        const completedTodos = todos.tasks.filter(
          (todo) => todo.isCompleted,
        ).length;
        const activeTodos = totalTodos - completedTodos;

        const mediumPriorityTodos = todos.tasks.filter(
          (todo) => todo.priority === "medium",
        ).length;
        const highPriorityTodos = todos.tasks.filter(
          (todo) => todo.priority === "high",
        ).length;
        const lowPriorityTodos = todos.tasks.filter(
          (todo) => todo.priority === "low",
        ).length;
        const username = todos.tasks[0].User?.name || "";

        setTodoStats({
          totalTodos,
          completedTodos,
          activeTodos,
          username,
          mediumPriorityTodos,
          highPriorityTodos,
          lowPriorityTodos,
        });
      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const percentageCompleted =
    todoStats.totalTodos > 0
      ? Math.round((todoStats.completedTodos / todoStats.totalTodos) * 100)
      : 0;

  const percentageOutstanding =
    todoStats.totalTodos > 0
      ? Math.round((todoStats.activeTodos / todoStats.totalTodos) * 100)
      : 0;

  return (
    <div>
      <h2>Your Profile</h2>
      <p>
        User, {todoStats.username}, logged in under {email || "Not available"}
      </p>

      <h3>Your Todo Stats</h3>
      {loading && <p>Loading statistics...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && !error && (
        <div>
          <p>Total tasks: {todoStats.totalTodos}</p>
          <p>Completed tasks: {todoStats.completedTodos}</p>
          <p>Active tasks: {todoStats.activeTodos}</p>
          {todoStats.totalTodos > 0 && (
            <p>Percentage of Tasks Completed: {percentageCompleted}%</p>
          )}
          {todoStats.totalTodos > 0 && (
            <p>Percentage of Tasks Outstanding: {percentageOutstanding}%</p>
          )}
          <p>High Priority Tasks: {todoStats.highPriorityTodos}</p>
          <p>Medium Priority Tasks: {todoStats.mediumPriorityTodos}</p>
          <p>Low Priority Tasks: {todoStats.lowPriorityTodos}</p>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
