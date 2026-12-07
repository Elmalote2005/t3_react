import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Box, Typography, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Button, Paper, TextField, Divider, Tabs, Tab } from "@mui/material";

const Login = () => {
  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("");
  const [registerRole, setRegisterRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { login } = useAuth();

  const validarEmail = (correo) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };

  const validarPassword = (pass) => {
    return pass.length >= 6;
  };

  const limpiarErrores = () => {
    setError("");
    setEmailError("");
    setPasswordError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    limpiarErrores();

    const emailLimpio = email.trim();
    const passwordLimpia = password.trim();

    if (!role) {
      setError("Por favor selecciona tu rol");
      return;
    }
    if (!emailLimpio || !passwordLimpia) {
      setError("Por favor completa todos los campos");
      return;
    }
    if (!validarEmail(emailLimpio)) {
      setEmailError("Por favor ingresa un correo valido");
      return;
    }
    if (!validarPassword(passwordLimpia)) {
      setPasswordError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    const exito = login(emailLimpio, passwordLimpia, role);
    if (!exito) {
      setError("Correo, contraseña o rol incorrectos");
    }
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    limpiarErrores();

    const emailLimpio = email.trim();
    const passwordLimpia = password.trim();
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) {
      setError("Por favor ingresa tu nombre completo");
      return;
    }
    if (!registerRole) {
      setError("Por favor selecciona un rol");
      return;
    }
    if (!emailLimpio || !passwordLimpia || !confirmarPassword.trim()) {
      setError("Por favor completa todos los campos");
      return;
    }
    if (!validarEmail(emailLimpio)) {
      setEmailError("Por favor ingresa un correo valido");
      return;
    }
    if (!validarPassword(passwordLimpia)) {
      setPasswordError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (passwordLimpia !== confirmarPassword.trim()) {
      setPasswordError("Las contraseñas no coinciden");
      return;
    }

    alert("Registro exitoso. Ahora puedes iniciar sesion.");
    setTab("login");
    setNombre("");
    setEmail("");
    setPassword("");
    setConfirmarPassword("");
    setRegisterRole("");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "70vh",
        py: 4
      }}
    >
      <Paper elevation={4} sx={{ p: 5, width: 420, borderRadius: 3 }}>
        <Typography variant="h5" align="center" sx={{ mb: 1, color: "#f73737", fontWeight: 700 }}>
          El Paraiso Frio
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
          {tab === "login" ? "Inicia sesion para continuar" : "Crea tu cuenta"}
        </Typography>

        <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 3 }}>
          <Tab value="login" label="Iniciar Sesion" />
          <Tab value="registro" label="Registrarse" />
        </Tabs>

        {tab === "login" ? (
          <form onSubmit={handleLogin}>
            <FormControl component="fieldset" sx={{ width: "100%", mb: 3 }}>
              <FormLabel component="legend">Selecciona tu rol</FormLabel>
              <RadioGroup value={role} onChange={(e) => setRole(e.target.value)}>
                <FormControlLabel value="admin" control={<Radio />} label="Administrador" />
                <FormControlLabel value="cliente" control={<Radio />} label="Cliente" />
              </RadioGroup>
            </FormControl>

            <Divider sx={{ my: 2 }} />

            <TextField
              label="Correo electronico"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              error={!!emailError}
              helperText={emailError}
            />
            <TextField
              label="Contrasena"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              error={!!passwordError}
              helperText={passwordError}
            />

            {error && (
              <Typography color="error" variant="body2" sx={{ mt: 2, mb: 1 }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                bgcolor: "#f73737",
                "&:hover": { bgcolor: "#d62c2c" },
                py: 1.2
              }}
            >
              Iniciar Sesion
            </Button>
          </form>
        ) : (
          <form onSubmit={handleRegistro}>
            <TextField
              label="Nombre completo"
              fullWidth
              margin="normal"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre completo"
            />
            <TextField
              label="Correo electronico"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              error={!!emailError}
              helperText={emailError}
            />
            <TextField
              label="Contrasena"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimo 6 caracteres"
              error={!!passwordError}
              helperText={passwordError}
            />
            <TextField
              label="Confirmar contrasena"
              type="password"
              fullWidth
              margin="normal"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              placeholder="Repite tu contrasena"
            />
            <FormControl component="fieldset" sx={{ width: "100%", mt: 2, mb: 2 }}>
              <FormLabel component="legend">Selecciona un rol</FormLabel>
              <RadioGroup value={registerRole} onChange={(e) => setRegisterRole(e.target.value)}>
                <FormControlLabel value="cliente" control={<Radio />} label="Cliente" />
                <FormControlLabel value="admin" control={<Radio />} label="Administrador" />
              </RadioGroup>
            </FormControl>

            {error && (
              <Typography color="error" variant="body2" sx={{ mt: 2, mb: 1 }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                bgcolor: "#f73737",
                "&:hover": { bgcolor: "#d62c2c" },
                py: 1.2
              }}
            >
              Crear Cuenta
            </Button>
          </form>
        )}
      </Paper>
    </Box>
  );
};

export default Login;
