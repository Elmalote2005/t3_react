import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { IceCreamProvider } from './context/IceCreamContext';
import AppBarComponent from './components/AppBar';
import Footer from './components/Footer';
import Landing from './components/Landing';
import Sabores from './pages/Sabores';
import Nosotros from './pages/Nosotros';
import Home from './pages/Home';

function App() {
  return (
    <AuthProvider>
      <IceCreamProvider>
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
      </IceCreamProvider>
    </AuthProvider>
  );
}

export default App;
