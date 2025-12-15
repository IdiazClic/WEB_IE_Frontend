// C:\Users\Usuario\WEB_IE\frontend\src\pages\LoginPage.jsx

import React, { useState } from 'react';
// 🚨 Importar signOut para cerrar sesión
import { signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "firebase/auth"; 
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config'; 

function LoginPage() {
    // ----------------------------------------------------
    // ESTADOS
    // ----------------------------------------------------
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [showPassword, setShowPassword] = useState(false); 
    
    const navigate = useNavigate();

    // 🚨 1. COMPROBAR EL TOKEN DE SESIÓN ACTUAL
    const isAdmin = localStorage.getItem('adminToken');
    
    // ----------------------------------------------------
    // FUNCIONALIDADES
    // ----------------------------------------------------
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // 🚨 2. FUNCIÓN PARA CERRAR SESIÓN (Logout)
    const handleLogout = () => {
        // Usamos la misma instancia de 'auth'
        signOut(auth).then(() => {
            // 1. Limpiar el token del localStorage del navegador
            localStorage.removeItem('adminToken');
            
            // 2. Redirigir al login y recargar el componente para mostrar el formulario
            navigate('/login', { replace: true }); 
            
            // Opcional: forzar una recarga completa para limpiar cualquier caché de token
            window.location.reload(); 

        }).catch((err) => {
            console.error("Error al cerrar sesión:", err);
            setError('Error al intentar cerrar la sesión actual.');
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setIsLoggingIn(true);

        try {
            // 1. Iniciar sesión con Firebase
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            
            // 2. Obtener y guardar el token para el Backend
            const idToken = await user.getIdToken();
            localStorage.setItem('adminToken', idToken);
            
            // 3. Redirigir al dashboard
            navigate('/admin/noticias'); 
            
        } catch (err) {
            console.error("Error de autenticación:", err.code, err.message);
            
            let errorMessage = 'Error desconocido al iniciar sesión.';
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
                errorMessage = 'Credenciales inválidas. Revisa el email y la contraseña.';
            } 
            setError(errorMessage);
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handlePasswordReset = async () => {
        if (!email) {
            alert("Por favor, ingrese su email en el campo antes de solicitar la recuperación.");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            alert("✅ Instrucciones enviadas: Revise su bandeja de entrada (y spam) para restablecer su contraseña.");
        } catch (error) {
            alert(`Error al enviar correo de recuperación: ${error.message}`);
        }
    };

    // ----------------------------------------------------
    // 🚨 RENDERIZADO CONDICIONAL: Si ya hay sesión, forzamos el Logout
    // ----------------------------------------------------
    if (isAdmin) {
        return (
            <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid var(--color-principal)', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: 'white', textAlign: 'center' }}>
                <h2>Ya hay una sesión de Administrador activa.</h2>
                <p>Para iniciar con otra cuenta o renovar el token, debe cerrar la sesión actual.</p>
                {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
                <button 
                    onClick={handleLogout} 
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: 'var(--color-secundario)', // Rojo institucional
                        color: 'white', 
                        border: 'none', 
                        cursor: 'pointer', 
                        marginTop: '20px',
                        borderRadius: '4px'
                    }}
                >
                    Cerrar Sesión Actual
                </button>
            </div>
        );
    }
    
    // ----------------------------------------------------
    // RENDERIZADO (JSX) - Formulario de Login normal
    // ----------------------------------------------------
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid var(--color-principal)', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', backgroundColor: 'white' }}>
            <h2>
                <span role="img" aria-label="lock">🔒</span> Acceso de Administrador
            </h2>
            <form onSubmit={handleLogin}>
                
                {/* Campo de Email */}
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc' }}
                    />
                </div>
                
                {/* Campo de Contraseña (Con botón Mostrar/Ocultar) */}
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Contraseña:</label>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <input
                            type={showPassword ? 'text' : 'password'} 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc' }}
                        />
                        <button 
                            type="button" 
                            onClick={togglePasswordVisibility}
                            style={{ 
                                padding: '10px 8px', 
                                marginLeft: '-1px', 
                                border: '1px solid #ccc',
                                borderLeft: 'none', 
                                backgroundColor: '#f8f9fa',
                                cursor: 'pointer',
                                fontSize: '1.2em' 
                            }}
                        >
                            {showPassword ? '🔒' : '👁️'}
                        </button>
                    </div>
                </div>
                
                {error && <p style={{ color: 'var(--color-secundario)', fontWeight: 'bold' }}>{error}</p>}
                
                {/* Enlace de Olvidó Contraseña */}
                <p style={{ textAlign: 'right', marginBottom: '15px' }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); handlePasswordReset(); }} 
                        style={{ color: 'var(--color-principal)', fontSize: '0.9em' }}>
                        ¿Olvidó su contraseña?
                    </a>
                </p>

                {/* Botón de Inicio de Sesión (Rojo Institucional) */}
                <button 
                    type="submit" 
                    disabled={isLoggingIn}
                    style={{ 
                        width: '100%', 
                        padding: '12px', 
                        backgroundColor: isLoggingIn ? '#6c757d' : 'var(--color-secundario)',
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '4px',
                        cursor: isLoggingIn ? 'not-allowed' : 'pointer'
                    }}
                >
                    {isLoggingIn ? 'Iniciando Sesión...' : 'Iniciar Sesión'}
                </button>
            </form>
        </div>
    );
}

export default LoginPage;