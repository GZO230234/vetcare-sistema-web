import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterEmployee from './pages/RegisterEmployee';
import Dashboard from './pages/Dashboard';
import Mascotas from './pages/Mascotas';
import MascotaDetalle from './pages/MascotaDetalle';
import Citas from './pages/Citas';
import NuevaCita from './pages/NuevaCita';
import CitaDetalle from './pages/CitaDetalle';
import Configuracion from './pages/Configuracion';
import VerificarCorreo from './pages/VerificarCorreo';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-employee" element={<RegisterEmployee />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mascotas" element={<Mascotas />} />
        <Route path="/mascotas/:id" element={<MascotaDetalle />} />
        <Route path="/citas" element={<Citas />} />
        <Route path="/citas/nueva" element={<NuevaCita />} />
        <Route path="/citas/:id" element={<CitaDetalle />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/verificar/:token" element={<VerificarCorreo />} />
        <Route path="/olvide-contrasena" element={<ForgotPassword />} />
        <Route path="/restablecer/:token" element={<ResetPassword />} />
      </Routes>
    </Router>
  );
}

export default App;
