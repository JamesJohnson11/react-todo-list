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
        <h1 className="page-title">User Profile</h1>
        <p className="page-description">
          View your todo stats and track your productivity.
        </p>
      </div>
      <div className="card flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0
                   items-center justify-center
                   rounded-full bg-primary-100
                   text-2xl font-bold text-primary-800"
        >
          {(todoStats.username || email || "U").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h2 className="section-title">
            {todoStats.username || "Your account"}
          </h2>

          <p className="break-all text-sm text-slate-600">
            {email || "Not available"}
          </p>
        </div>
      </div>
      {loading && (
        <div role="status" className="card">
          <p className="text-sm text-slate-600">Loading statistics...</p>
        </div>
      )}
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      <h2 className="text-xl font-semibold">Your Todo Stats</h2>
      {!loading && !error && (
        <>
          <div
            className="grid grid-cols-1
                     gap-4 sm:grid-cols-3"
          >
            <div className="card">
              <p className="text-sm font-medium text-slate-600">Total todos:</p>
              <p
                className="mt-2 text-3xl font-bold
                         tabular-nums text-slate-900"
              >
                {todoStats.total}
              </p>
            </div>
            <div className="card">
              <p className="text-sm font-medium text-slate-600">
                Completed todos:
              </p>
              <p
                className="mt-2 text-3xl font-bold
                         tabular-nums text-emerald-700"
              >
                {todoStats.completed}
              </p>
            </div>
            <div className="card">
              <p className="text-sm font-medium text-slate-600">
                Active todos:
              </p>
              <p
                className="mt-2 text-3xl font-bold
                         tabular-nums text-amber-700"
              >
                {todoStats.active}
              </p>
            </div>
          </div>
          <div className="card space-y-6">
            <h2 className="section-title">Todo completion</h2>
            <div>
              <div
                className="mb-2 flex items-center
                         justify-between"
              >
                <span className="text-sm text-slate-600">
                  Percentage of Todos Completed
                </span>
                <span
                  className="font-semibold
                           tabular-nums text-emerald-700"
                >
                  {percentageCompleted}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Completed tasks"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentageCompleted}
                className="h-3 overflow-hidden
                         rounded-full bg-slate-200"
              >
                <div
                  className="h-full rounded-full
                           bg-emerald-700
                           motion-safe:transition-all
                           motion-safe:duration-500"
                  style={{
                    width: `${percentageCompleted}%`,
                  }}
                />
              </div>
            </div>
            <div>
              <div
                className="mb-2 flex items-center
                         justify-between"
              >
                <span className="text-sm text-slate-600">
                  Percentage of Todos Outstanding
                </span>

                <span
                  className="font-semibold
                           tabular-nums text-amber-700"
                >
                  {percentageOutstanding}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Outstanding tasks"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentageOutstanding}
                className="h-3 overflow-hidden
                         rounded-full bg-slate-200"
              >
                <div
                  className="h-full rounded-full
                           bg-amber-700
                           motion-safe:transition-all
                           motion-safe:duration-500"
                  style={{
                    width: `${percentageOutstanding}%`,
                  }}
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
