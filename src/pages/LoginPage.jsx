import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { validateLogin } from "../utils/authValidation.js";
import { useNavigate, useLocation } from "react-router";
import { ListChecks, Mail, LockKeyhole, LoaderCircle } from "lucide-react";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingOn, setIsLoggingOn] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const { login, isAuthenticated, isInitializing } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (!isInitializing && isAuthenticated) {
      // Get intended destination from location state, default to /todos
      const priorLocation = location.state?.from;
      const from = priorLocation
        ? {
            pathname: priorLocation.pathname,
            search: priorLocation.search || "",
            hash: priorLocation.hash || "",
          }
        : "/todos";
      navigate(from, { replace: true });
    }
  }, [isInitializing, isAuthenticated, navigate, location.state]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isLoggingOn || isInitializing) return;

    setAuthError("");
    setFieldErrors({});

    const validation = validateLogin({
      email,
      password,
    });

    if (!validation.success) {
      const errors = {};

      for (const issue of validation.error.issues) {
        const field = issue.path[0];

        if (!errors[field]) {
          errors[field] = issue.message;
        }
      }

      setFieldErrors(errors);
      return;
    }

    setIsLoggingOn(true);

    try {
      const result = await login(
        validation.data.email,
        validation.data.password,
      );

      if (!result.success) {
        setAuthError(result.error);
      }
    } catch {
      setAuthError("Unable to sign in. Please try again.");
    } finally {
      setIsLoggingOn(false);
    }
  }

  return (
    <div
      className="flex min-h-[70vh] items-center
               justify-center py-8"
    >
      <div className="card w-full max-w-md sm:p-8">
        <div className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex h-14 w-14
                     items-center justify-center
                     rounded-2xl bg-primary-700
                     text-white"
          >
            <ListChecks size={30} aria-hidden="true" />
          </div>
          <h1 className="page-title">Log On</h1>
          <p className="page-description">Log in to manage your todos.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="email" className="form-label">
              Email:
            </label>
            <div className="relative">
              <Mail
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute
                         left-3 top-1/2
                         -translate-y-1/2
                         text-slate-600"
              />
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFieldErrors((prev) => ({
                    ...prev,
                    email: undefined,
                  }));
                }}
                placeholder="todolist@example.com"
                autoComplete="email"
                required
                maxLength={254}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                className={`form-input h-11 pl-10 ${
                  fieldErrors.email
                    ? "border-red-700 focus:outline-red-700"
                    : ""
                }`}
              />
            </div>

            {fieldErrors.email && (
              <p
                id="email-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="form-label">
              Password:
            </label>
            <div className="relative">
              <LockKeyhole
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute
                         left-3 top-1/2
                         -translate-y-1/2
                         text-slate-600"
              />
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);

                  setFieldErrors((prev) => ({
                    ...prev,
                    password: undefined,
                  }));
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                maxLength={254}
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? "password-error" : undefined
                }
                className={`form-input h-11 pl-10 ${
                  fieldErrors.password
                    ? "border-red-700 focus:outline-red-700"
                    : ""
                }`}
              />
            </div>
            {fieldErrors.password && (
              <p
                id="password-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fieldErrors.password}
              </p>
            )}
          </div>
          {authError && (
            <p role="alert" className="error-message">
              {authError}
            </p>
          )}
          <button
            type="submit"
            disabled={isLoggingOn || isInitializing}
            className="btn-primary w-full"
          >
            {isLoggingOn || isInitializing ? (
              <>
                <LoaderCircle
                  size={18}
                  aria-hidden="true"
                  className="motion-safe:animate-spin"
                />
                {isInitializing ? "Checking session..." : "Logging in..."}
              </>
            ) : (
              "Log In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
