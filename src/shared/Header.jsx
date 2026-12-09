import { useAuth } from "../contexts/AuthContext.jsx";
import Logoff from "../features/Logoff.jsx";

function Header() {
  const { isAuthenticated } = useAuth();
  const username = "Barry";

  return (
    <header>
      <h1>{username}'s Todo List</h1>
      {isAuthenticated && <Logoff />}
    </header>
  );
}

export default Header;
