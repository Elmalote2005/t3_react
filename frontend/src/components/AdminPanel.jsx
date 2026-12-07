import { useState } from "react";
import { useIceCream } from "../context/IceCreamContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Box, Typography, TextField, Button, Paper, Grid, Card, CardContent, Divider } from "@mui/material";

const AdminPanel = () => {
  const { iceCreams, addIceCream } = useIceCream();
  const { logout } = useAuth();
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && price && quantity) {
      addIceCream({
        name,
        price: Number(price),
        quantity: Number(quantity)
      });
      setName(""); setPrice(""); setQuantity("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", py: 4, px: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Typography variant="h5" sx={{ color: "#f73737", fontWeight: 700 }}>
          Panel de Administracion
        </Typography>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Cerrar Sesion
        </Button>
      </Box>
      
      <Paper elevation={3} sx={{ p: 4, mb: 5, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 3 }}>Agregar Nuevo Helado</Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField label="Nombre del helado" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField label="Precio ($)" type="number" fullWidth value={price} onChange={(e) => setPrice(e.target.value)} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField label="Cantidad disponible" type="number" fullWidth value={quantity} onChange={(e) => setQuantity(e.target.value)} />
            </Grid>
          </Grid>
          <Button type="submit" variant="contained" sx={{ mt: 3, bgcolor: "#f73737", "&:hover": { bgcolor: "#d62c2c" } }}>
            Agregar Helado
          </Button>
        </form>
      </Paper>
      <Divider sx={{ mb: 4 }} />
      <Typography variant="h6" sx={{ mb: 3 }}>Inventario de Helados</Typography>
      <Grid container spacing={2}>
        {iceCreams.map((ice) => (
          <Grid item xs={12} sm={6} md={4} key={ice.id}>
            <Card sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>{ice.name}</Typography>
                <Typography variant="body1" sx={{ color: "#f73737", fontWeight: 700 }}>
                  ${ice.price.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Disponibles: {ice.quantity} unidades
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminPanel;
