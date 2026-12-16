import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
const AUTH_STORAGE_KEY = "todo-app-auth";

// Custom hook with error checking
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [isInitializing, setIsInitializing] = useState(true);
  const [sessionError, setSessionError] = useState("");

  function clearSession() {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);

    setEmail("");
    setToken("");
  }

  function saveSession(userEmail, csrfToken) {
    sessionStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        email: userEmail,
        token: csrfToken,
      }),
    );

    setEmail(userEmail);
    setToken(csrfToken);
  }

  // Restore and verify the session on application startup.
  useEffect(() => {
    const controller = new AbortController();

    async function restoreSession() {
      try {
        const storedAuth = sessionStorage.getItem(AUTH_STORAGE_KEY);

        if (!storedAuth) return;

        let savedAuth;

        try {
          savedAuth = JSON.parse(storedAuth);
        } catch {
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
          return;
        }

        if (
          typeof savedAuth?.email !== "string" ||
          typeof savedAuth?.token !== "string" ||
          !savedAuth.email ||
          !savedAuth.token
        ) {
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
          return;
        }

        // Verify that the backend session still exists.
        const response = await fetch("/api/tasks?page=0&limit=1", {
          method: "GET",
          credentials: "include",
          signal: controller.signal,
        });

        if (response.status === 401) {
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to verify the current session.");
        }

        // Restore React state only after verification.
        setEmail(savedAuth.email);
        setToken(savedAuth.token);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSessionError(
            "Unable to verify your session. Please refresh and try again.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsInitializing(false);
        }
      }
    }

    restoreSession();

    return () => controller.abort();
  }, []);

  const login = async (userEmail, password) => {
    try {
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, password }),
        credentials: "include",
      };

      const res = await fetch("/api/users/logon", options);
      const data = await res.json();

      if (res.ok && data.email && data.csrfToken) {
        setEmail(data.email);
        setToken(data.csrfToken);
        saveSession(data.email, data.csrfToken);
        setSessionError("");
        return { success: true };
      } else {
        return {
          success: false,
          error: `Authentication failed: ${data?.message}`,
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message || "Network error during login",
      };
    }
  };

  const logout = async () => {
    if (!token) {
      setEmail("");
      setToken("");
      return { success: true };
    }

    try {
      const response = await fetch("/api/users/logoff", {
        method: "POST",
        headers: { "X-CSRF-TOKEN": token },
        credentials: "include",
      });

      setEmail("");
      setToken("");

      if (response.ok) {
        clearSession();
        setSessionError("");
        return {
          success: true,
        };
      }
      return {
        success: false,
        error: "Logout request failed, but you have been logged out locally.",
      };
    } catch (error) {
      setEmail("");
      setToken("");
      return {
        success: false,
        error: error.message || "Network error during logout",
      };
    }
  };

  const value = {
    email,
    token,
    isAuthenticated: Boolean(email && token),
    isInitializing,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
