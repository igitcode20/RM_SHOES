import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("usuario");
    if (token && userStr) setUsuario(JSON.parse(userStr));
    setCargando(false);
  }, []);

  const login = async (correo, password) => {
    const { data } = await api.post("/api/auth/login", { correo, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data));
    setUsuario(data);
    return data;
  };

  const registro = async (datos) => {
    const { data } = await api.post("/api/auth/registro", datos);
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data));
    setUsuario(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUsuario(null);
  };

  return (
    <AuthContext.Provider
      value={{ usuario, login, registro, logout, cargando }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
