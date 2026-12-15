import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";

function Logoff() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogoff = async () => {
    const result = await logout();

    if (result.success) {
      navigate("/login", { replace: true });
    } else {
      console.error(result.error);
    }
  };

  return (
    <button type="button" onClick={handleLogoff} className="btn-secondary">
      <LogOut size={16} aria-hidden="true" />
      <span>Log off</span>
    </button>
  );
}

export default Logoff;
