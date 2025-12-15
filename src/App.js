import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
// Importaremos estos componentes después
// import Dashboard from './pages/Dashboard'; 
// import NoticiasAdmin from './pages/NoticiasAdmin'; 
// import SitioPublico from './pages/SitioPublico'; 

function App() {
  // Función temporal para verificar si el usuario está logueado (solo revisando el token)
  const isAuthenticated = () => {
    return localStorage.getItem('adminToken') !== null;
  };

  // Componente de Ruta Protegida (solo Admin)
  const ProtectedRoute = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/login" />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas (Módulos: Inicio, Quienes Somos, Noticias, Documentos, Contacto) */}
        {/* Usaremos un solo componente base para el sitio público por ahora */}
        <Route path="/" element={<p>Sitio Público (Módulos: Inicio, Quienes Somos, etc.)</p>} />
        
        {/* Ruta de Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas (Panel de Administración) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              {/* Aquí irá el Dashboard principal */}
              <p>Panel Principal de Administración</p>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/noticias" 
          element={
            <ProtectedRoute>
              {/* Aquí irá la vista para crear/gestionar noticias */}
              <p>Gestión de Noticias</p>
            </ProtectedRoute>
          } 
        />
        
        {/* Ruta para cualquier otra URL */}
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;