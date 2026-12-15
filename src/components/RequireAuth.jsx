import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import { LoaderCircle } from "lucide-react";

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: location }, replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  if (!isAuthenticated) {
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

        <p className="text-sm text-slate-600">Redirecting to login...</p>
      </div>
    );
  }

  return children;
}

export default RequireAuth;
