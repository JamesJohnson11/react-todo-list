import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";

function navLinkStyle({ isActive }) {
  return `
    inline-flex min-h-11 items-center justify-center
    rounded-lg px-3 py-2 text-sm font-medium
    transition-colors duration-200
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-primary-700
    ${
      isActive
        ? "bg-primary-50 text-primary-700 font-semibold"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;
}

function Navigation() {
  const { isAuthenticated, isInitializing } = useAuth();

  return (
    <nav aria-label="Main navigation">
      <ul className="flex flex-wrap items-center gap-1">
        <li>
          <NavLink to="/about" className={navLinkStyle}>
            About
          </NavLink>
        </li>
        {!isInitializing &&
          (isAuthenticated ? (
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
          ) : (
            <li>
              <NavLink to="/login" className={navLinkStyle}>
                Login
              </NavLink>
            </li>
          ))}
      </ul>
    </nav>
  );
}

export default Navigation;
