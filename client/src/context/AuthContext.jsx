import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../config/api";

// Context
const AuthContext = createContext();

// Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, username, role, token }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) {
      api.auth
        .me(token)
        .then((data) => {
          const u = { id: data.id, username: data.username, role: data.role, token };
          setUser(u);
        })
        .catch(() => {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    const data = await api.auth.login(username, password);
    const token = data.token || data.Token || data.user?.token;
    const role = data.role || data.Role || data.user?.role || data.UserResponse?.role || data.UserResponse?.Role || data.User?.Role;
    const u = {
      id: data.id || data.ID || data.user?.id,
      username: data.username || data.Username || data.user?.username,
      role: role || "teacher",
      token,
    };
    localStorage.setItem("token", token);
    localStorage.setItem("role", u.role);
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook untuk akses context
export const useAuth = () => {
  return useContext(AuthContext);
};
