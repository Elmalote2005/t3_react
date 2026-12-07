import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { AuthProvider, useAuth } from './context/AuthContext';
import { IceCreamProvider } from './context/IceCreamContext';
import AppBarComponent from './components/AppBar';
import Footer from './components/Footer';
import Landing from './components/Landing';
import Sabores from './pages/Sabores';
import Nosotros from './pages/Nosotros';
import Home from './pages/Home';
import AdminPanel from './components/AdminPanel';
import ClientPanel from './components/ClientPanel';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { isLoggedIn, user } = useAuth();
  
  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }
  
  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to="/" />;
  }
  
  return children;
};

const AppContent = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#fff" }}>
      <AppBarComponent />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/sabores" element={<Sabores />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminPanel />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/cliente" 
            element={
              <ProtectedRoute allowedRole="cliente">
                <ClientPanel />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
};

function App() {
  return (
    <AuthProvider>
      <IceCreamProvider>
        <Router>
          <AppContent />
        </Router>
      </IceCreamProvider>
    </AuthProvider>
  );
}

export default App;
