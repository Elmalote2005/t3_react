import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import OptimizedImage from "../shared/components/OptimizedImage";
import AppBarComponent from "../shared/components/AppBar";
import Footer from "../shared/components/Footer";

const Home = () => {
  const navigate = useNavigate();
  
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBarComponent />
      <Container component="main" maxWidth="md" sx={{ py: 6, flexGrow: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Box sx={{ textAlign: "center", width: "100%" }}>
          <OptimizedImage
            src="/heladoRosa.webp"
            alt="El Paraiso Frio - Helados artesanales en Medellin"
            width={280}
            height={280}
            borderRadius="50%"
            sx={{
              border: "4px solid #d62c2c",
              boxShadow: "0 4px 20px rgba(214, 44, 44, 0.15)",
              mb: 4
            }}
          />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 2, color: "#d62c2c", fontSize: { xs: "2rem", md: "3rem" } }}>
            El Paraiso Frio
          </Typography>
          <Typography variant="h5" sx={{ mb: 3, color: "#666", fontWeight: 400 }}>
            Helados artesanales - Medellin, Colombia
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 5, maxWidth: "480px", mx: "auto", lineHeight: 1.8 }}>
            Hechos con frutas frescas de la region y recetas familiares. Sin colorantes artificiales.
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button variant="contained" size="large" onClick={() => navigate("/sabores")}
              sx={{ bgcolor: "#d62c2c", "&:hover": { bgcolor: "#b82424" }, px: 5, py: 1.5, borderRadius: "50px" }}>
              Ver Sabores
            </Button>
            <Button variant="outlined" size="large" onClick={() => navigate("/nosotros")}
              sx={{ borderColor: "#d62c2c", color: "#d62c2c", "&:hover": { borderColor: "#b82424", bgcolor: "rgba(214,44,44,0.05)" }, px: 5, py: 1.5, borderRadius: "50px" }}>
              Conocenos
            </Button>
          </Box>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default Home;
