import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("portfolio_token") || "");
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("portfolio_user"));
    } catch {
      return null;
    }
  });

  function saveSession(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("portfolio_token", nextToken);
    localStorage.setItem("portfolio_user", JSON.stringify(nextUser));
  }

  function signOut() {
    if (token) {
      fetch("/api/auth/signout", {
        headers: { Authorization: `Bearer ${token}` }
      }).catch(() => {});
    }
    setToken("");
    setUser(null);
    localStorage.removeItem("portfolio_token");
    localStorage.removeItem("portfolio_user");
  }

  async function authenticatedFetch(url, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch(url, { ...options, headers });
  }

  return (
    <AuthContext.Provider value={{ token, user, saveSession, signOut, authenticatedFetch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
