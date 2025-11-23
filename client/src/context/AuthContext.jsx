import React, { createContext, useContext, useState } from "react";

// Context
const AuthContext = createContext();

// Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user = { role: "admin" } atau { role: "teacher" }

  const login = (role) => {
    setUser({ role });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook untuk akses context
export const useAuth = () => {
  return useContext(AuthContext);
};
