import { useState, useRef, useEffect } from "react";
import { Box, Typography, Button, Container, Grid, Paper, Card, CardContent } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import AppBarComponent from "./AppBar";
import Login from "./Login";
import AdminPanel from "./AdminPanel";
import ClientPanel from "./ClientPanel";
import Footer from "./Footer";

const LazyImage = ({ src, alt, size = 160 }) => {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "200px" });

    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={imgRef}
      sx={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        border: "3px solid #f73737",
        bgcolor: "#fef5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {isVisible && (
        <Box
          component="img"
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          loading="lazy"
          decoding="async"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 0.3s ease-in-out"
          }}
        />
      )}
    </Box>
  );
};

const Landing = () => {
  const { isLoggedIn, user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  const saboresDestacados = [
    { nombre: "Fresa Natural", descripcion: "Fresas frescas, dulzura natural.", imagen: "/images/heladoFresa.webp", precio: "$3.800" },
    { nombre: "Crema de Mora", descripcion: "Mora antioquena, sabor intenso.", imagen: "/images/heladoMora.webp", precio: "$4.000" },
    { nombre: "Multicolor", descripcion: "Mezcla de sabores frutales.", imagen: "/images/heladoMulticolor.webp", precio: "$3.500" },
    { nombre: "Chocolate", descripcion: "Chocolate cremoso e intenso.", imagen: "/images/heladoChocolate.webp", precio: "$4.200" },
    { nombre: "Chicle", descripcion: "Sabor fresco y divertido.", imagen: "/images/heladoChicle.webp", precio: "$3.700" },
    { nombre: "Paleta", descripcion: "Refrescante y deliciosa.", imagen: "/images/paleta.webp", precio: "$2.900" },
    { nombre: "Choco Cono", descripcion: "Crujiente por fuera, cremoso por dentro.", imagen: "/images/chococono.webp", precio: "$3.200" }
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#fff" }}>
      <AppBarComponent />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {!isLoggedIn ? (
          <>
            {!showLogin ? (
              <>
                <Box 
                  component="section"
                  sx={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#fff", pt: 4, pb: 6 }}
                >
                  <Container maxWidth="sm" sx={{ textAlign: "center" }}>
                    <Box
                      component="img"
                      src="/images/heladoFondo.webp"
                      alt="El Paraiso Frio - Helados artesanales en Medellin"
                      loading="eager"
                      decoding="sync"
                      width={260}
                      height={260}
                      sx={{
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "4px solid #f73737",
                        boxShadow: "0 4px 16px rgba(247, 55, 55, 0.15)",
                        mb: 4
                      }}
                    />
                    <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 2, color: "#d62c2c", fontSize: { xs: "2rem", md: "2.5rem" } }}>
                      El Paraiso Frio
                    </Typography>
                    <Typography variant="h6" component="p" sx={{ mb: 3, color: "#666", fontWeight: 400 }}>
                      Helados artesanales - Medellin
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 4, color: "#777", maxWidth: "420px", mx: "auto", lineHeight: 1.6 }}>
                      Hechos con frutas frescas y recetas familiares. Descubre tus sabores favoritos.
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => setShowLogin(true)}
                      sx={{ 
                        bgcolor: "#f73737", 
                        "&:hover": { bgcolor: "#d62c2c" },
                        px: 4,
                        py: 1.2,
                        fontSize: "1rem",
                        borderRadius: 2,
                        textTransform: "none"
                      }}
                    >
                      Iniciar Sesion
                    </Button>
                  </Container>
                </Box>

                <Box component="section" sx={{ bgcolor: "#fef5f5", py: 8 }}>
                  <Container maxWidth="lg">
                    <Box sx={{ textAlign: "center", mb: 6 }}>
                      <Typography variant="h5" component="h2" sx={{ color: "#f73737", fontWeight: 700, mb: 1 }}>
                        Nuestros Sabores
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Elaborados diariamente para ti
                      </Typography>
                    </Box>
                    <Grid container spacing={3}>
                      {saboresDestacados.map((sabor, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                          <Card elevation={0} sx={{ height: "100%", borderRadius: 4, bgcolor: "#fff", p: 2 }}>
                            <Box sx={{ display: "flex", justifyContent: "center" }}>
                              <LazyImage src={sabor.imagen} alt={`Helado de ${sabor.nombre}`} size={140} />
                            </Box>
                            <CardContent sx={{ textAlign: "center", pb: 2 }}>
                              <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600, color: "#f73737" }}>
                                {sabor.nombre}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.85rem", mb: 1 }}>
                                {sabor.descripcion}
                              </Typography>
                              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#333" }}>
                                {sabor.precio}
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Container>
                </Box>

                <Box component="section">
                  <Container maxWidth="lg" sx={{ py: 8 }}>
                    <Box sx={{ textAlign: "center", mb: 5 }}>
                      <Typography variant="h5" component="h2" sx={{ color: "#f73737", fontWeight: 700, mb: 1 }}>
                        Por que elegirnos?
                      </Typography>
                    </Box>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #fce4e4", height: "100%" }}>
                          <Typography variant="subtitle1" component="h3" sx={{ color: "#f73737", fontWeight: 600, mb: 1 }}>Naturales</Typography>
                          <Typography variant="body2" color="text.secondary">Solo frutas frescas y ingredientes locales.</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #fce4e4", height: "100%" }}>
                          <Typography variant="subtitle1" component="h3" sx={{ color: "#f73737", fontWeight: 600, mb: 1 }}>Hecho a mano</Typography>
                          <Typography variant="body2" color="text.secondary">Elaborados con dedicacion cada dia.</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #fce4e4", height: "100%" }}>
                          <Typography variant="subtitle1" component="h3" sx={{ color: "#f73737", fontWeight: 600, mb: 1 }}>Siempre fresco</Typography>
                          <Typography variant="body2" color="text.secondary">Produccion diaria en cantidades pequeñas.</Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Container>
                </Box>

                <Box component="section" sx={{ bgcolor: "#fef5f5", py: 6 }}>
                  <Container maxWidth="sm" sx={{ textAlign: "center" }}>
                    <Typography variant="subtitle1" component="h3" sx={{ color: "#f73737", fontWeight: 600, mb: 1 }}>Visitanos</Typography>
                    <Typography variant="body2" color="text.secondary">Calle Principal #123, Centro - Medellin</Typography>
                    <Typography variant="body2" color="text.secondary">Lunes a Viernes: 9:00 a.m. - 8:00 p.m.</Typography>
                  </Container>
                </Box>
              </>
            ) : (
              <Container maxWidth="xs" sx={{ py: 8 }}>
                <Button onClick={() => setShowLogin(false)} sx={{ mb: 2, color: "#f73737" }}>Volver</Button>
                <Login />
              </Container>
            )}
          </>
        ) : user?.role === "admin" ? (
          <AdminPanel />
        ) : (
          <ClientPanel />
        )}
      </Box>
      <Footer />
    </Box>
  );
};

export default Landing;
