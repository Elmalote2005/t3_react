import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import AppBarComponent from "./components/AppBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sabores from "./pages/Sabores";
import Nosotros from "./pages/Nosotros";
import Landing from "./components/Landing";

function App() {
  return (
    <Router>
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#fff" }}>
        <AppBarComponent />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/sabores" element={<Sabores />} />
            <Route path="/nosotros" element={<Nosotros />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;

