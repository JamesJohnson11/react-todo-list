import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { LoaderCircle } from "lucide-react";

function HomePage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/todos", { replace: true });
    } else {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);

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

      <p className="text-sm text-slate-600">Redirecting...</p>
    </div>
  );
}

export default HomePage;
