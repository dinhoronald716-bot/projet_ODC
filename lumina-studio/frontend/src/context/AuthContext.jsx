import React, { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("lumina_admin_token"));
  const [email, setEmail] = useState(() => localStorage.getItem("lumina_admin_email"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/auth/me")
      .then((data) => setEmail(data.email))
      .catch(() => {
        setToken(null);
        localStorage.removeItem("lumina_admin_token");
        localStorage.removeItem("lumina_admin_email");
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function login(loginEmail, password) {
    const data = await api.post("/auth/login", { email: loginEmail, password });
    localStorage.setItem("lumina_admin_token", data.token);
    localStorage.setItem("lumina_admin_email", data.email);
    setToken(data.token);
    setEmail(data.email);
  }

  function logout() {
    localStorage.removeItem("lumina_admin_token");
    localStorage.removeItem("lumina_admin_email");
    setToken(null);
    setEmail(null);
  }

  return (
    <AuthContext.Provider value={{ token, email, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
