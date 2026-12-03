import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// Credenciales de ejemplo
const CREDENCIALES = {
  admin: {
    email: "admin@elparaisofrio.com",
    password: "admin123"
  },
  cliente: {
    email: "cliente@elparaisofrio.com",
    password: "cliente123"
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = (email, password, role) => {
    // Validar que todos los datos lleguen
    if (!email || !password || !role) {
      return false;
    }

    // Verificar credenciales segun el rol seleccionado
    const credencialesCorrectas = CREDENCIALES[role];
    if (
      email === credencialesCorrectas.email &&
      password === credencialesCorrectas.password
    ) {
      setUser({ email, role });
      setIsLoggedIn(true);
      return true;
    }

    // Si no coinciden
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
