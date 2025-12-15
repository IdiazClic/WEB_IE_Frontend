import React from 'react';
import { Link } from 'react-router-dom';
import { getAuth, signOut } from "firebase/auth";

const handleLogout = () => {
    const auth = getAuth();
    signOut(auth).then(() => {
        // 1. Limpiar el token del localStorage del navegador
        localStorage.removeItem('adminToken');
        
        // 2. Redirigir al usuario a la página de inicio o login
        navigate('/'); 
        
        console.log("Sesión cerrada exitosamente.");
    }).catch((error) => {
        console.error("Error al cerrar sesión:", error);
    });
};

// ... y en tu componente JSX, añade el botón:
// <button onClick={handleLogout}>Cerrar Sesión</button>

function Header() {
    const navStyle = {
        display: 'flex',
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '15px 20px',
        backgroundColor: 'var(--color-principal)', 
        color: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
    };

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontWeight: 'bold',
        padding: '5px 10px',
        borderRadius: '4px',
        transition: 'background-color 0.3s',
        whiteSpace: 'nowrap',
    };
    
    return (
        <header style={navStyle}>
            
            {/* BLOQUE IZQUIERDO: TÍTULO DEL SITIO */}
            <Link to="/" style={{...linkStyle, fontSize: '1.2em'}}>Web_IE</Link> 
            
            {/* BLOQUE DERECHO: MÓDULOS DE NAVEGACIÓN */}
            <div style={{ display: 'flex', gap: '20px' }}>
                
                <Link to="/" style={linkStyle}>Inicio</Link> 
                <Link to="/quienes-somos" style={linkStyle}>Quiénes somos</Link>
                <Link to="/noticias" style={linkStyle}>Noticias</Link>
                <Link to="/documentos" style={linkStyle}>Documentos</Link>
                <Link to="/contacto" style={linkStyle}>Contacto</Link>
                
                {/* Botón Admin */}
                <Link to="/login" style={{...linkStyle, backgroundColor: 'var(--color-secundario)'}}>
                    <span role="img" aria-label="admin">👤 Admin</span>
                </Link>
            </div>
        </header>
    );
}

export default Header;