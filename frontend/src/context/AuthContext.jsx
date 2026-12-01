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
      return { exito: false, mensaje: "Faltan datos para iniciar sesion" };
    }

    // Verificar credenciales segun el rol seleccionado
    const credencialesCorrectas = CREDENCIALES[role];
    if (
      email === credencialesCorrectas.email &&
      password === credencialesCorrectas.password
    ) {
      setUser({ email, role });
      setIsLoggedIn(true);
      return { exito: true, mensaje: "Bienvenido!" };
    }

    // Si no coinciden
    return { exito: false, mensaje: "Correo o contraseña incorrectos" };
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
