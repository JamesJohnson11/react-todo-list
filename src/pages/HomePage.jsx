import { Navigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { LoaderCircle } from "lucide-react";

function HomePage() {
  const { isAuthenticated, isInitializing, sessionError } = useAuth();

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

        <p className="text-sm text-slate-600">Preparing your workspace...</p>
      </div>
    );
  }

  if (sessionError) {
    return (
      <div className="card mx-auto max-w-md space-y-4">
        <p role="alert" className="error-message">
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

  return <Navigate to={isAuthenticated ? "/todos" : "/login"} replace />;
}

export default HomePage;
