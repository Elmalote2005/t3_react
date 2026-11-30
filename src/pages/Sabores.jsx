import { Box, Typography, Container, Grid, Card, CardContent } from "@mui/material";
import OptimizedImage from "../components/OptimizedImage";

const Sabores = () => {
  const sabores = [
    { id: 1, nombre: "Paleta Especial", descripcion: "Deliciosa paleta artesanal de frutas frescas.", precio: "$3.500", imagen: "/images/paleta.webp", alt: "Paleta helada artesanal" }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h4" component="h1" sx={{ color: "#d62c2c", fontWeight: 700, mb: 2 }}>
          🍦 Nuestros Sabores
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Elaborados diariamente con ingredientes frescos
        </Typography>
      </Box>
      <Grid container spacing={3}>
        {sabores.map((s) => (
          <Grid item xs={12} sm={6} md={4} key={s.id}>
            <Card elevation={2} sx={{ height: "100%", borderRadius: 3, transition: "transform 0.3s", "&:hover": { transform: "translateY(-5px)" } }}>
              <Box sx={{ display: "flex", justifyContent: "center", pt: 3 }}>
                <OptimizedImage src={s.imagen} alt={s.alt} width={140} height={140} borderRadius="50%"
                  sx={{ border: "3px solid #d62c2c", objectFit: "cover" }} />
              </Box>
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: "#d62c2c" }}>{s.nombre}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{s.descripcion}</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{s.precio}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Sabores;
