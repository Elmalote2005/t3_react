import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

const AppBarComponent = () => {
  const { isLoggedIn, logout, user } = useAuth();

  return (
    <AppBar position="static" sx={{ bgcolor: "#f73737" }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
          🍧 El Paraíso Frío
          {isLoggedIn && (
            <Typography component="span" variant="body2" sx={{ ml: 2, opacity: 0.9 }}>
              — {user?.role === "admin" ? "🔧 Administrador" : "🛒 Cliente"}
            </Typography>
          )}
        </Typography>
        {isLoggedIn && (
          <Button color="inherit" onClick={logout}>
            Cerrar Sesión
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default AppBarComponent;
