import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { IceCreamProvider } from './context/IceCreamContext';
import Landing from './shared/components/Landing';
import Sabores from './pages/Sabores';
import Nosotros from './pages/Nosotros';
import Home from './pages/Home';

function App() {
  return (
    <AuthProvider>
      <IceCreamProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/home" element={<Home />} />
            <Route path="/sabores" element={<Sabores />} />
            <Route path="/nosotros" element={<Nosotros />} />
          </Routes>
        </Router>
      </IceCreamProvider>
    </AuthProvider>
  );
}

export default App;
