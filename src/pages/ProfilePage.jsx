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
    <section className="space-y-6">
      <div>
        <h2 className="page-title">Your Profile</h2>
        {todoStats.username && (
          <p className="page-description">
            User, {todoStats.username}, logged in under {email}.
          </p>
        )}
        {!todoStats.username && (
          <p style={{ color: "red" }}>Email unavailable.</p>
        )}
      </div>
      <div className="card flex items-center gap-4">
        <div
          className="flex h-16 w-16 shrink-0
                      items-center justify-center
                      rounded-full bg-cyan-100
                      text-2xl font-bold text-cyan-600"
        >
          {(todoStats.username || email || "U").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold">
            {todoStats.username || "Your account"}
          </h3>

          <p className="break-all text-sm text-slate-500">
            {email || "Not available"}
          </p>
        </div>
      </div>
      {loading && (
        <div role="status" className="card animate-pulse">
          <p className="text-sm text-slate-500">Loading statistics...</p>
        </div>
      )}
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      <h3 className="text-xl font-semibold">Your Todo Stats</h3>
      {!loading && !error && (
        <>
          <div
            className="grid grid-cols-1 gap-4
                        sm:grid-cols-3"
          >
            <div className="card">
              <p className="text-sm text-slate-500">Total todos:</p>
              <p className="mt-2 text-3xl font-bold">{todoStats.total}</p>
            </div>
            <div className="card">
              <p className="text-sm text-slate-500">Completed todos:</p>
              <p
                className="mt-2 text-3xl font-bold
                          text-emerald-600"
              >
                {todoStats.completed}
              </p>
            </div>
            <div className="card">
              <p className="text-sm text-slate-500">Active todos:</p>
              <p
                className="mt-2 text-3xl font-bold
                          text-amber-600"
              >
                {todoStats.active}
              </p>
            </div>
          </div>
          <div className="card space-y-6">
            <h3 className="section-title">Todo completion</h3>
            <div>
              <div
                className="mb-2 flex items-center
                            justify-between"
              >
                <span className="text-sm text-slate-500">
                  Percentage of Todos Completed
                </span>
                <span className="font-semibold text-cyan-600">
                  {percentageCompleted}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Completed tasks"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentageCompleted}
                className="h-3 overflow-hidden rounded-full
                         bg-slate-100"
              >
                <div
                  className="h-full rounded-full bg-cyan-600
                           transition-all duration-500"
                  style={{ width: `${percentageCompleted}%` }}
                />
              </div>
            </div>
            <div>
              <div
                className="mb-2 flex items-center
                            justify-between"
              >
                <span className="text-sm text-slate-500">
                  Percentage of Todos Outstanding
                </span>

                <span className="font-semibold text-amber-600">
                  {percentageOutstanding}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Outstanding tasks"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentageOutstanding}
                className="h-3 overflow-hidden rounded-full
                         bg-slate-100"
              >
                <div
                  className="h-full rounded-full bg-amber-500
                           transition-all duration-500"
                  style={{ width: `${percentageOutstanding}%` }}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ProfilePage;
