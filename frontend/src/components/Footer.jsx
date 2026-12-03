import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: "#222", color: "#fff", py: 4, mt: "auto" }}>
      <Typography variant="body2" sx={{ textAlign: "center" }}>
        © 2026 El Paraiso Frio — Todos los derechos reservados
      </Typography>
    </Box>
  );
};

export default Footer;
