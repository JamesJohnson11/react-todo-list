import { useAuth } from "../contexts/AuthContext.jsx";
import Logoff from "../features/Logoff.jsx";
import Navigation from "../shared/Navigation.jsx";
import { ListChecks } from "lucide-react";

function Header() {
  const { isAuthenticated } = useAuth();
  const username = "Barry";

  return (
    <header
      className="sticky top-0 z-50 w-full
                 border-b border-slate-200
                 bg-white/95 backdrop-blur-md"
    >
      <div
        className="flex w-full flex-wrap items-center
                   justify-between gap-4
                   px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0
                       items-center justify-center
                       rounded-xl bg-primary-700
                       text-white"
          >
            <ListChecks size={23} aria-hidden="true" />
          </div>
          <div>
            <h1
              className="text-lg font-bold
                         tracking-tight text-slate-900"
            >
              {username}'s Todo List
            </h1>
            <p className="text-xs text-slate-600">Personal workspace</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Navigation />
          {isAuthenticated && <Logoff />}
        </div>
      </div>
    </header>
  );
}

export default Header;
