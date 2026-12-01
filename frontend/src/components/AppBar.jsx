import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const AppBarComponent = () => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#d62c2c" }}>
      <Toolbar>
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ flexGrow: 1, fontWeight: 700, textDecoration: "none", color: "inherit" }}
        >
          El Paraiso Frio
        </Typography>
        <Button color="inherit" component={Link} to="/">Inicio</Button>
        <Button color="inherit" component={Link} to="/sabores">Sabores</Button>
        <Button color="inherit" component={Link} to="/nosotros">Nosotros</Button>
      </Toolbar>
    </AppBar>
  );
};

export default AppBarComponent;
