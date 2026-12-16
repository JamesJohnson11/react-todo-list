import { useLocation, Navigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import { LoaderCircle, AlertCircle } from "lucide-react";

function RequireAuth({ children }) {
  const { isAuthenticated, isInitializing, sessionError } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div
        role="status"
        className="flex min-h-[60vh] flex-col
                   items-center justify-center gap-3"
      >
        <LoaderCircle
          size={32}
          aria-hidden="true"
          className="text-primary-700
                     motion-safe:animate-spin"
        />

        <p className="text-sm text-slate-600">
          Verifying your session...
        </p>
      </div>
    );
  }

  if (sessionError) {
    return (
      <div className="card mx-auto max-w-md space-y-4 text-center">
        <AlertCircle
          size={32}
          aria-hidden="true"
          className="mx-auto text-red-700"
        />

        <h1 className="section-title">
          Unable to verify session
        </h1>

        <p role="alert" className="text-sm text-slate-600">
          {sessionError}
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          Re-try authentication
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  return children;
}

export default RequireAuth;
