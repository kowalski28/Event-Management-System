import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const TOKEN_KEY = "event-mgmt-admin-token";
const EMAIL_KEY = "event-mgmt-admin-email";

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [adminEmail, setAdminEmail] = useState(() =>
    localStorage.getItem(EMAIL_KEY)
  );

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (adminEmail) {
      localStorage.setItem(EMAIL_KEY, adminEmail);
    } else {
      localStorage.removeItem(EMAIL_KEY);
    }
  }, [adminEmail]);

  const login = (email, value) => {
    setAdminEmail(email);
    setToken(value);
  };

  const logout = () => {
    setAdminEmail(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({
      token,
      adminEmail,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, adminEmail]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};


