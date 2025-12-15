// C:\Users\Usuario\WEB_IE\frontend\src\App.jsx

import React from 'react'; 
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 🚨 LÍNEA ELIMINADA: NO IMPORTARSE A SÍ MISMO (import App from './App.jsx';) 🚨

import Header from './components/Header.jsx'; 

// --- IMPORTACIONES DE PÁGINAS ---
// Asegúrate de que TODOS estos archivos existan y terminen en .jsx
import LoginPage from './pages/LoginPage.jsx';
import NoticiasAdmin from './pages/NoticiasAdmin.jsx'; 
import SolicitudesAdmin from './pages/SolicitudesAdmin.jsx'; 
import DocumentosAdmin from './pages/DocumentosAdmin.jsx';
import InicioPage from './pages/InicioPage.jsx'; 
import QuienesSomosPage from './pages/QuienesSomosPage.jsx';
import NoticiasPublicasPage from './pages/NoticiasPublicasPage.jsx';
import DocumentosPage from './pages/DocumentosPage.jsx';
import ContactoPage from './pages/ContactoPage.jsx'; 


function App() {
    // Lógica de autenticación
    const isAuthenticated = () => {
        return localStorage.getItem('adminToken') !== null;
    };
    const ProtectedRoute = ({ children }) => {
        return isAuthenticated() ? children : <Navigate to="/login" />;
    };

    return (
        <BrowserRouter>
            <Header /> 
            
            <main style={{ padding: '20px' }}>
                <Routes>
                    {/* Módulos Públicos */}
                    <Route path="/" element={<InicioPage />} />
                    <Route path="/quienes-somos" element={<QuienesSomosPage />} />
                    <Route path="/noticias" element={<NoticiasPublicasPage />} />
                    <Route path="/documentos" element={<DocumentosPage />} />
                    <Route path="/contacto" element={<ContactoPage />} />
                    
                    {/* Rutas de Gestión */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/admin" element={<ProtectedRoute><NoticiasAdmin /></ProtectedRoute>} />
                    <Route path="/admin/noticias" element={<ProtectedRoute><NoticiasAdmin /></ProtectedRoute>} />
                    <Route path="/admin/documentos" element={<ProtectedRoute><DocumentosAdmin /></ProtectedRoute>} /> 
                    <Route path="/admin/solicitudes" element={<ProtectedRoute><SolicitudesAdmin /></ProtectedRoute>} /> 

                    <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;