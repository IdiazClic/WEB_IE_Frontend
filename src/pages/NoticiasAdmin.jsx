import axios from 'axios';
import React, { useState } from 'react';

// Asegúrate de que tu .env tenga VITE_API_URL=http://localhost:3000
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'; 

function NoticiasAdmin() {
    // 🚨 ESTADOS: Aquí definimos todas las variables que cambian
    const [titulo, setTitulo] = useState('');
    const [contenido, setContenido] = useState('');
    const [imagen, setImagen] = useState(null); // <-- Estado para el archivo seleccionado
    const [mensaje, setMensaje] = useState(null); // Usamos null para inicializar
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        setMensaje(null); // Limpiamos mensajes anteriores

        // 1. Obtener el token del Administrador
        const token = localStorage.getItem('adminToken');

        if (!token) {
            setMensaje({ type: 'error', text: 'Usuario no autenticado. Inicie sesión.' });
            setCargando(false);
            return;
        }

        // 2. Validación de la imagen (más estricta)
        if (!imagen) {
            setMensaje({ type: 'error', text: 'Debe seleccionar una imagen para la noticia.' });
            setCargando(false);
            return;
        }

        // 3. Crear el objeto FormData
        const formData = new FormData();
        formData.append('titulo', titulo);
        formData.append('contenido_html', contenido);
        
        // 🚨 CORRECCIÓN CRÍTICA: Adjuntar el archivo real usando el estado 'imagen'.
        // El nombre 'imagen' aquí debe coincidir con 'upload.single('imagen')' del backend.
        formData.append('imagen', imagen); 
        
        // El resto del código de envío es eficiente y no necesita cambios:

        try {
            // 4. Enviar la petición POST al backend
            // Usamos la URL completa. La ruta del backend debe ser /api/noticias
            const response = await axios.post(`${BASE_URL}/api/noticias`, formData, {
                headers: {
                    // Axios gestiona el 'Content-Type' como multipart/form-data automáticamente con FormData
                    'Authorization': `Bearer ${token}`,
                },
            });

            setMensaje({ type: 'success', text: response.data.message || 'Noticia publicada con éxito!' });
            
            // Limpiar el formulario después del éxito
            setTitulo('');
            setContenido('');
            setImagen(null);
            document.getElementById('file-input').value = null; 

        } catch (error) {
            console.error("Error al subir noticia:", error.response || error);
            const errMessage = error.response?.data?.message || 'Error al comunicarse con el servidor o token expirado. Intente cerrar sesión y volver a entrar.';
            setMensaje({ type: 'error', text: `Fallo: ${errMessage}` });
            
            // Si el error es 401/403 (token), el usuario debe ser notificado:
            if (error.response?.status === 401 || error.response?.status === 403) {
                 setMensaje({ type: 'error', text: `Fallo: Token de administrador inválido o expirado. Cierre sesión y vuelva a entrar.` });
            }

        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid #007bff', borderRadius: '8px' }}>
            <h3>✍️ Publicar Nueva Noticia/Actividad (Admin)</h3>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Título:</label>
                    <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Contenido (HTML/Texto):</label>
                    <textarea value={contenido} onChange={(e) => setContenido(e.target.value)} required style={{ width: '100%', padding: '8px', minHeight: '150px' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Imagen Destacada:</label>
                    <input 
                        type="file" 
                        id="file-input"
                        accept="image/*" 
                        // 🚨 CORRECCIÓN: Almacenamos el archivo real, no el evento
                        onChange={(e) => setImagen(e.target.files[0])} 
                        required
                        style={{ width: '100%', padding: '8px' }} 
                    />
                </div>
                
                {mensaje && (
                    <p style={{ color: mensaje.type === 'success' ? 'green' : 'red', fontWeight: 'bold' }}>
                        {mensaje.text}
                    </p>
                )}

                <button 
                    type="submit" 
                    disabled={cargando}
                    style={{ width: '100%', padding: '10px', backgroundColor: cargando ? '#6c757d' : '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: cargando ? 'not-allowed' : 'pointer' }}
                >
                    {cargando ? 'Publicando...' : 'Publicar Noticia'}
                </button>
            </form>
        </div>
    );
}

export default NoticiasAdmin;