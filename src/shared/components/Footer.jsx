import { Box, Typography, Divider } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#f73737",
        color: "#fff",
        py: 3,
        mt: "auto"
      }}
    >
      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />
      <Typography variant="body2" align="center" sx={{ mt: 2 }}>
        🍧 El Paraíso Frío — Todos los derechos reservados © {new Date().getFullYear()}
      </Typography>
    </Box>
  );
};

export default Footer;
