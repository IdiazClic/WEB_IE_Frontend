import React, { useState } from 'react';
import axios from 'axios';

// 🚨 VARIABLES CRÍTICAS 🚨
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'; 
const GRADOS = ['1er Grado', '2do Grado', '3er Grado', '4to Grado', '5to Grado'];

function ContactoPage() {
    const [formData, setFormData] = useState({
        tipo_solicitud: 'Matrícula Nueva',
        nombre_apoderado: '',
        dni_apoderado: '',
        nombre_estudiante: '',
        grado_solicitado: GRADOS[0],
        telefono: '',
        email: ''
    });
    const [mensaje, setMensaje] = useState(null);
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        setMensaje(null);

        try {
            const response = await axios.post(`${API_URL}/contacto/submit`, formData);
            setMensaje({ type: 'success', text: response.data.message });
            setFormData({ ...formData, nombre_apoderado: '', dni_apoderado: '', nombre_estudiante: '', telefono: '', email: '' });
        } catch (error) {
            const errMessage = error.response?.data?.message || 'Error al enviar la solicitud. Intente más tarde.';
            setMensaje({ type: 'error', text: errMessage });
        } finally {
            setCargando(false);
        }
    };
    
    // ===============================================
    // 🎨 ESTILOS PARA ARREGLAR EL LAYOUT
    // ===============================================
    const mainContainerStyle = {
        padding: '40px 20px', 
        width: '100%', 
        boxSizing: 'border-box', 
    };
    
    const layoutStyle = {
        display: 'grid',
        gridTemplateColumns: 'minmax(250px, 1fr) 2fr 1.5fr', 
        gap: '30px', 
        alignItems: 'flex-start',
        margin: '0 auto', 
        maxWidth: '1400px', 
    };
    
    const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '4px' };
    const formGridStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' };

    return (
        <div className="main-contacto-container" style={mainContainerStyle}>
            
            {/* TÍTULO RESALTADO DE CONTACTO (CENTRAL) */}
            <div style={{ 
                backgroundColor: '#DC3545', // Color Rojo (secundario)
                color: 'white',
                padding: '15px 20px', 
                borderRadius: '8px', 
                marginBottom: '40px', 
                maxWidth: '700px', 
                margin: '0 auto 40px auto', 
                textAlign: 'center', 
                border: '2px solid #0047AB', // Color azul (principal)
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
            }}>
                <h2 style={{ fontSize: '1.8em', margin: '0', color: 'white' }}>
                    <span role="img" aria-label="phone" style={{ marginRight: '10px' }}>📞</span> 
                    Contacto y E-Channels
                </h2>
            </div>

            {/* CONTENEDOR PRINCIPAL CON GRID DE 3 COLUMNAS */}
            <div style={layoutStyle}>
                
                {/* 1. Sección para la IMAGEN / SIMULACIÓN GRÁFICA (Columna Izquierda) */}
                <div style={{ 
                    // Contenedor que simula la caja de la imagen
                    backgroundColor: 'white', 
                    borderRadius: '8px',
                    padding: '0',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    height: '100%', // Asegura que se estire
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        textAlign: 'center',
                        padding: '40px 20px',
                        backgroundColor: '#F5F5F5', // Fondo gris muy claro para contraste
                        borderRadius: '8px 8px 0 0', // Bordes redondeados solo arriba
                        // Altura mínima para que no se colapse
                        minHeight: '200px', 
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                        
                        {/* Ícono Grande (simulando una imagen temática) */}
                        <div style={{
                            backgroundColor: '#0047AB', // Color azul principal
                            borderRadius: '50%', // Circular
                            padding: '30px',
                            marginBottom: '20px',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                        }}>
                            <i className="fas fa-headset" style={{ fontSize: '40px', color: 'white' }}></i>
                        </div>
                    </div>
                    
                    {/* Texto de Apoyo (Abajo del ícono) */}
                    <div style={{ padding: '20px', textAlign: 'center' }}>
                        <h3 style={{ color: '#DC3545', fontSize: '1.5em', margin: '0 0 10px 0' }}>
                            Asesoría de Matrícula
                        </h3>
                        <p style={{ color: '#6c757d', fontSize: '1.1em', maxWidth: '100%' }}>
                            Estamos listos para ayudarte con tu proceso de inscripción y resolver todas tus dudas.
                        </p>
                    </div>

                </div>


                {/* 2. Sección Principal de FORMULARIO (Columna Central) */}
                <div style={{ 
                    backgroundColor: 'white', 
                    padding: '30px', 
                    borderRadius: '8px', 
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' 
                }}> 
                    
                    <h3 style={{ color: '#0047AB', marginBottom: '15px', textAlign: 'center' }}>
                        Trámite: {formData.tipo_solicitud} (2026)
                    </h3>
                    
                    {/* Mensajes de feedback */}
                    {mensaje && (
                        <p className={mensaje.type === 'success' ? 'mensaje-exito' : 'mensaje-error'} style={{ marginBottom: '15px', padding: '10px', borderRadius: '4px', textAlign: 'center' }}>
                            {mensaje.text}
                        </p>
                    )}

                    {/* Formulario de Solicitud (Mis campos) */}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                        
                        {/* Tipo de Trámite */}
                        <label style={{ display: 'block', marginBottom: '5px' }}>Seleccione Tipo de Trámite:</label>
                        <select
                            name="tipo_solicitud"
                            value={formData.tipo_solicitud}
                            onChange={handleChange}
                            style={{ ...inputStyle, fontSize: '1.1em', backgroundColor: '#e9ecef', padding: '12px' }}
                        >
                            <option value="Matrícula Nueva">Matrícula Nueva</option>
                            <option value="Renovación 2026">Renovación de Matrícula</option>
                        </select>
                        
                        {/* Datos Apoderado */}
                        <h4 style={{ color: '#DC3545', borderBottom: '1px solid #eee', paddingBottom: '10px', marginTop: '20px' }}>Datos del Apoderado</h4>
                        <div style={formGridStyle}>
                            <input type="text" name="nombre_apoderado" placeholder="Nombre Apoderado" value={formData.nombre_apoderado} onChange={handleChange} required style={inputStyle} />
                            <input type="text" name="dni_apoderado" placeholder="DNI Apoderado" value={formData.dni_apoderado} onChange={handleChange} required style={inputStyle} />
                        </div>
                        
                        {/* Datos Estudiante */}
                        <h4 style={{ color: '#DC3545', borderBottom: '1px solid #eee', paddingBottom: '10px', marginTop: '20px' }}>Datos del Estudiante</h4>
                        <div style={formGridStyle}>
                            <input type="text" name="nombre_estudiante" placeholder="Nombre Estudiante" value={formData.nombre_estudiante} onChange={handleChange} required style={inputStyle} />
                            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={inputStyle} />
                        </div>

                        {/* Grado Solicitado y Contacto */}
                        <h4 style={{ color: '#DC3545', borderBottom: '1px solid #eee', paddingBottom: '10px', marginTop: '20px' }}>Grado y Contacto</h4>
                        <div style={formGridStyle}>
                            {formData.tipo_solicitud === 'Matrícula Nueva' && (
                                <select name="grado_solicitado" value={formData.grado_solicitado} onChange={handleChange} required style={inputStyle}>
                                    <option value="">Seleccione Grado</option>
                                    {GRADOS.map(g => <option key={g} value={g}>{g}</option>)}
                                </select>
                            )}
                            <input type="tel" name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleChange} style={inputStyle} />
                        </div>

                        <button 
                            type="submit" 
                            disabled={cargando}
                            style={{ width: '100%', padding: '12px', backgroundColor: '#0047AB', color: 'white', border: 'none', borderRadius: '4px', marginTop: '20px', fontWeight: 'bold' }}
                        >
                            {cargando ? 'Enviando Solicitud...' : 'Enviar Solicitud'}
                        </button>
                    </form>
                </div>
                
                
                {/* 3. Información de Ubicación (Columna Derecha) */}
                <div style={{ 
                    padding: '20px', 
                    backgroundColor: '#0047AB', // Fondo azul principal
                    color: 'white', 
                    borderRadius: '8px', 
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    height: 'fit-content' 
                }}>
                    <h3 style={{ color: 'white', borderBottom: '1px solid white', paddingBottom: '10px', marginBottom: '15px' }}>
                        Información de Ubicación
                    </h3>
                    <p style={{ marginBottom: '5px' }}>📞 Teléfono: (044) 445 328</p>
                    <p style={{ marginBottom: '5px' }}>✉️ Email: contacto@webie.edu.pe</p>
                    <p style={{ marginBottom: '20px' }}>📍 Dirección: Av. Principal #123, La Esperanza</p>
                    
                    {/* Mapa de Google Maps (simulado) */}
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.88035251642!2d-79.03099908468798!3d-8.03367128211029!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad19f4a1f4b88d%3A0x633535f212265000!2sLa%20Esperanza!5e0!3m2!1sen!2spe!4v1634592000000"
                        width="100%" 
                        height="250" 
                        style={{ border: 0, borderRadius: '4px' }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        title="Ubicación I.E."
                    />
                </div>
            </div>
        </div>
    );
}


export default ContactoPage;
