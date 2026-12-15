import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate, useLocation } from "react-router";
import { ListChecks, Mail, LockKeyhole, LoaderCircle } from "lucide-react";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get intended destination from location state, default to /todos
  const from = location.state?.from?.pathname || "/todos";

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoggingOn(true);
    setAuthError("");

    const result = await login(email, password);

    if (!result.success) {
      setAuthError(result.error);
    }

    setIsLoggingOn(false);
  }

  return (
    <div
      className="flex min-h-[35vh]
                  justify-center py-8"
    >
      <div className="card w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex h-14 w-14
                        items-center justify-center
                        rounded-2xl bg-slate-600
                        text-white"
          >
            <ListChecks size={30} />
          </div>
          <h2 className="page-title">Log On</h2>
          <p className="page-description">Log in to manage your todos.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="form-label">
              Email:
            </label>
            <div className="relative">
              <Mail
                size={18}
                className="pointer-events-none absolute
                         left-3 top-1/2 -translate-y-1/2
                         text-slate-400"
              />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="todolist@example.com"
                required
                className="form-input pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <div className="relative">
              <LockKeyhole
                size={18}
                className="pointer-events-none absolute
                         left-3 top-1/2 -translate-y-1/2
                         text-slate-400"
              />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="form-input pl-10"
              />
            </div>
          </div>
          {authError && <p style={{ color: "red" }}>{authError}</p>}
          <button
            type="submit"
            disabled={isLoggingOn}
            className="btn-primary w-full"
          >
            {isLoggingOn && <LoaderCircle size={18} className="animate-spin" />}
            {isLoggingOn ? "Logging in..." : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
