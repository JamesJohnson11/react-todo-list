import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";

function navLinkStyle({ isActive }) {
  return `rounded-lg px-3 py-2 text-sm font-medium
    transition-colors duration-200
    ${
      isActive
        ? "bg-slate-50 text-slate-700"
        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
    }`;
}

function Navigation() {
  const { isAuthenticated } = useAuth();

  return (
    <nav>
      <ul
        style={{ listStyle: "none", display: "flex", gap: "1rem", padding: 0 }}
      >
        <li>
          <NavLink to="/about" className={navLinkStyle}>
            About
          </NavLink>
        </li>
        {isAuthenticated && (
          <>
            <li>
              <NavLink to="/todos" className={navLinkStyle}>
                Todos
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={navLinkStyle}>
                Profile
              </NavLink>
            </li>
          </>
        )}
        {!isAuthenticated && (
          <li>
            <NavLink to="/login" className={navLinkStyle}>
              Login
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
