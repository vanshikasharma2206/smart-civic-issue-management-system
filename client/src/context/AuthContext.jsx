import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getMeApi, loginApi, registerApi } from "../services/authService";
import { setToken as setApiToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setApiToken(token);
      localStorage.setItem("token", token);
      getMeApi()
        .then((res) => setUser(res.user))
        .catch(() => {
          setToken("");
          setUser(null);
          localStorage.removeItem("token");
          setApiToken("");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
      setUser(null);
      localStorage.removeItem("token");
      setApiToken("");
    }
  }, [token]);

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await registerApi(payload);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    setToken("");
    setUser(null);
  };

  const value = useMemo(
    () => ({ token, user, loading, login, register, logout }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
