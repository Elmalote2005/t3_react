import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Box, Typography, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, Button, Paper, TextField, Divider } from "@mui/material";

const Login = () => {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { login } = useAuth();

  // Validar formato de correo
  const validarEmail = (correo) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };

  // Validar contraseña
  const validarPassword = (pass) => {
    return pass.length >= 6;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setEmailError("");
    setPasswordError("");

    // Quitar espacios innecesarios
    const emailLimpio = email.trim();
    const passwordLimpia = password.trim();

    // Validar rol
    if (!role) {
      setError("Por favor selecciona tu rol");
      return;
    }

    // Validar campos vacios
    if (!emailLimpio || !passwordLimpia) {
      setError("Por favor completa todos los campos");
      return;
    }

    // Validar formato de correo
    if (!validarEmail(emailLimpio)) {
      setEmailError("Por favor ingresa un correo valido (ej: nombre@correo.com)");
      return;
    }

    // Validar longitud de contraseña
    if (!validarPassword(passwordLimpia)) {
      setPasswordError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    // Intentar iniciar sesion — ahora recibe objeto con exito y mensaje
    const resultado = login(emailLimpio, passwordLimpia, role);
    if (!resultado.exito) {
      setError(resultado.mensaje);
    }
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
      <Paper elevation={4} sx={{ p: 5, width: 400, borderRadius: 3 }}>
        <Typography variant="h5" align="center" sx={{ mb: 1, color: "#f73737", fontWeight: 700 }}>
          El Paraiso Frio
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 4 }}>
          Inicia sesion para continuar
        </Typography>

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
      </Paper>
    </Box>
  );
};

export default Login;
