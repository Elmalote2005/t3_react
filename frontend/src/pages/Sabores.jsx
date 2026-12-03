import { Box, Typography, Container, Grid, Card, CardContent } from "@mui/material";
import AppBarComponent from "../components/AppBar";

const Sabores = () => {
  const sabores = [
    { id: 1, nombre: "Fresa Natural", descripcion: "Fresas frescas, dulzura natural.", precio: "$3.800", imagen: "/heladoFresa.webp", alt: "Helado de fresa" },
    { id: 2, nombre: "Crema de Mora", descripcion: "Mora antioquena, sabor intenso.", precio: "$4.000", imagen: "/heladoMora.webp", alt: "Helado de mora" },
    { id: 3, nombre: "Multicolor", descripcion: "Mezcla de sabores frutales.", precio: "$3.500", imagen: "/heladoMulticolor.webp", alt: "Helado multicolor" },
    { id: 4, nombre: "Chocolate", descripcion: "Chocolate cremoso e intenso.", precio: "$4.200", imagen: "/heladoChocolate.webp", alt: "Helado de chocolate" },
    { id: 5, nombre: "Chicle", descripcion: "Sabor fresco y divertido.", precio: "$3.700", imagen: "/heladoChicle.webp", alt: "Helado de chicle" },
    { id: 6, nombre: "Paleta Especial", descripcion: "Deliciosa paleta artesanal de frutas frescas.", precio: "$3.500", imagen: "/paleta.webp", alt: "Paleta helada artesanal" },
    { id: 7, nombre: "Choco Cono", descripcion: "Crujiente por fuera, cremoso por dentro.", precio: "$3.200", imagen: "/chococono.webp", alt: "Choco cono" }
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBarComponent />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 }, flexGrow: 1 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h4" component="h1" sx={{ color: "#d62c2c", fontWeight: 700, mb: 2 }}>
            Nuestros Sabores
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
                  <img src={s.imagen} alt={s.alt} style={{ width: 140, height: 140, borderRadius: "50%", border: "3px solid #d62c2c", objectFit: "cover" }} />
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
    </Box>
  );
};

export default Sabores;
