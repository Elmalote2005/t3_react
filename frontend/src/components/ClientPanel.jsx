import { useState } from "react";
import { useIceCream } from "../context/IceCreamContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Grid, Card, CardContent, Button, TextField, Divider, Paper, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const ClientPanel = () => {
  const { iceCreams, orders, addToOrder, removeOrderItem } = useIceCream();
  const { logout } = useAuth();
  const navigate = useNavigate();
  
  const [quantities, setQuantities] = useState({});

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: Math.max(1, Number(value) || 1) });
  };

  const handleAddToCart = (iceCream) => {
    const cantidad = quantities[iceCream.id] || 1;
    if (cantidad <= iceCream.quantity) {
      addToOrder(iceCream, cantidad);
      setQuantities({ ...quantities, [iceCream.id]: 1 });
    }
  };

  const total = orders.reduce((sum, item) => sum + item.subtotal, 0);

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", py: 4, px: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Typography variant="h5" sx={{ color: "#f73737", fontWeight: 700 }}>
          Catalogo de Helados
        </Typography>
        <Button variant="outlined" color="error" onClick={handleLogout}>
          Cerrar Sesion
        </Button>
      </Box>

      {iceCreams.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
          No hay helados disponibles en este momento.
        </Typography>
      ) : (
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {iceCreams.map((ice) => (
            <Grid item xs={12} sm={6} md={4} key={ice.id}>
              <Card sx={{ borderRadius: 2, height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{ice.name}</Typography>
                  <Typography variant="body1" sx={{ color: "#f73737", fontWeight: 700, mb: 1 }}>
                    ${ice.price.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Disponibles: {ice.quantity}
                  </Typography>
                  <TextField
                    label="Cantidad"
                    type="number"
                    size="small"
                    inputProps={{ min: 1, max: ice.quantity }}
                    value={quantities[ice.id] || 1}
                    onChange={(e) => handleQuantityChange(ice.id, e.target.value)}
                    sx={{ width: 80, mr: 2 }}
                  />
                  <Button
                    variant="contained"
                    size="small"
                    sx={{ bgcolor: "#f73737", "&:hover": { bgcolor: "#d62c2c" } }}
                    onClick={() => handleAddToCart(ice)}
                    disabled={ice.quantity === 0}
                  >
                    Agregar
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Divider sx={{ mb: 4 }} />

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 3 }}>Mis Pedidos</Typography>
        {orders.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No has agregado helados a tu pedido aun. Empieza a comprar!
          </Typography>
        ) : (
          <>
            {orders.map((item) => (
              <Box key={item.id} sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 1.5,
                borderBottom: "1px solid #eee"
              }}>
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>{item.name}</Typography>
                  <Typography variant="body2">
                    {item.cantidad} × ${item.price.toLocaleString()} = ${item.subtotal.toLocaleString()}
                  </Typography>
                </Box>
                <IconButton size="small" color="error" onClick={() => removeOrderItem(item.id)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
            <Box sx={{ mt: 3, textAlign: "right" }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#f73737" }}>
                Total: ${total.toLocaleString()}
              </Typography>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default ClientPanel;
