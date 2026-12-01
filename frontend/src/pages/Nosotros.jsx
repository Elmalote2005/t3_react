import { Box, Typography, Container, Grid, Paper } from "@mui/material";
import AppBarComponent from "../shared/components/AppBar";
import Footer from "../shared/components/Footer";

const Nosotros = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBarComponent />
      <Container maxWidth="lg" sx={{ py: 8, flexGrow: 1 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h4" component="h1" sx={{ color: "#d62c2c", fontWeight: 700, mb: 2 }}>
            Sobre Nosotros
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "600px", mx: "auto" }}>
            Una tradicion familiar que empezo con una receta sencilla y mucho amor.
          </Typography>
        </Box>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h6" sx={{ color: "#d62c2c", fontWeight: 600, mb: 2 }}>Nuestra Historia</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                El Paraiso Frio nacio en Medellin con la idea de ofrecer helados artesanales elaborados con frutas locales y recetas familiares. Creemos que lo natural sabe mejor.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h6" sx={{ color: "#d62c2c", fontWeight: 600, mb: 2 }}>Nuestra Mision</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Llevar alegria con productos frescos, deliciosos y elaborados con responsabilidad. Cada helado cuenta una historia de dedicacion.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </Box>
  );
};

export default Nosotros;
