import React, { useState, useEffect } from 'react';
import axios from 'axios';

// ------------------------------------------------------------------------------------
// 1. DATOS SIMULADOS (FALLBACK) - Lista completa de documentos de gestión
// ------------------------------------------------------------------------------------
const DOCUMENTOS_CLAVE = [
    { id: 1, nombre: "Plan de Trabajo (PAT)", enlace_url: "#", fecha_publicacion: "2024-03-01", tipo_documento: "Gestión", fecha_subida: "1/3/2024", archivo_url: "#" },
    { id: 2, nombre: "Proyecto Curricular Institucional (PCI)", enlace_url: "#", fecha_publicacion: "2023-12-15", tipo_documento: "Gestión", fecha_subida: "1/12/2023", archivo_url: "#" },
    { id: 3, nombre: "Reglamento Interno (RI)", enlace_url: "#", fecha_publicacion: "2024-01-20", tipo_documento: "Reglamento", fecha_subida: "15/1/2024", archivo_url: "#" },
    { id: 4, nombre: "Proyecto Educativo Ambiental Integrado (PEAI)", enlace_url: "#", fecha_publicacion: "2024-04-10", tipo_documento: "Gestión", fecha_subida: "10/4/2024", archivo_url: "#" },
    { id: 5, nombre: "Plan de Actualización y Capacitación Docente (PACD)", enlace_url: "#", fecha_publicacion: "2024-02-01", tipo_documento: "Gestión", fecha_subida: "1/2/2024", archivo_url: "#" },
];

// ------------------------------------------------------------------------------------
// 2. COMPONENTE PRINCIPAL
// ------------------------------------------------------------------------------------
function DocumentosPage() {
    const [documentos, setDocumentos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Lógica de carga de documentos desde la API
    useEffect(() => {
        const fetchDocumentos = async () => {
            setCargando(true);
            setError(null);
            
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
            
            try {
                const response = await axios.get(`${API_URL}/documentos`); 
                setDocumentos(Array.isArray(response.data) ? response.data : []); 
            } catch (err) {
                console.error("Error al obtener documentos:", err);
                setError("No se pudieron cargar los documentos del servidor. Se muestran ejemplos.");
                setDocumentos(DOCUMENTOS_CLAVE); 
            } finally {
                setCargando(false);
            }
        };

        fetchDocumentos();
    }, []); 
    
    
    // ------------------------------------------------------------------------------------
    // 3. FUNCIÓN DE RENDERIZADO DE CAJA (Contenedor Elegante con Miniatura GRANDE y GRIS)
    // ------------------------------------------------------------------------------------
    const renderDocumentoLista = (doc) => (
        // Estilo de Contenedor/Caja para cada documento
        <div key={doc.id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '20px', 
            marginBottom: '15px', 
            borderRadius: '8px',
            backgroundColor: '#fff', 
            border: '1px solid #ddd', 
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)' 
        }}>
            
            {/* Contenedor del Título y Detalles (incluye la miniatura simulada) */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                
                {/* SIMULACIÓN GRÁFICA DE LA IMAGEN/PORTADA (Mini Hoja más grande y Gris) */}
                <div style={{ 
                    marginRight: '20px', 
                    minWidth: '50px', 
                    height: '70px', // Aumentado
                    width: '50px', // Aumentado
                    backgroundColor: '#444444', // Gris Oscuro Elegante
                    border: '1px solid #333333', 
                    position: 'relative', 
                    borderRadius: '2px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)'
                }}>
                    {/* Ícono de PDF en el centro del documento */}
                    <i className="fas fa-file-pdf" style={{ 
                        fontSize: '25px', // Ícono un poco más grande
                        color: 'white',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)'
                    }}></i>
                    
                    {/* SIMULACIÓN DE LA ESQUINA DOBLADA */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: 0,
                        height: 0,
                        borderLeft: '12px solid transparent', // Tamaño de la doblez ajustado
                        borderBottom: '12px solid transparent',
                        borderTop: '12px solid #FFFFFFCC', 
                    }}></div>
                </div>
                {/* ------------------------------------------------------------- */}


                <div>
                    {/* Título */}
                    <h4 style={{ margin: '0 0 5px 0', color: '#0047AB', fontSize: '1.2em' }}>
                        {doc.nombre}
                    </h4> 
                    {/* Detalles */}
                    <p style={{ margin: 0, fontSize: '0.9em', color: '#6c757d' }}>
                        Tipo: {doc.tipo_documento || 'General'} | Subido: {new Date(doc.fecha_publicacion || doc.fecha_subida).toLocaleDateString('es-PE')}
                    </p>
                </div>
            </div>
            
            {/* Botón de Descargar Rojo */}
            <a 
                href={doc.archivo_url || doc.enlace_url || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                    backgroundColor: '#DC3545', // Color Rojo
                    color: 'white', 
                    padding: '10px 20px', 
                    borderRadius: '5px', 
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    minWidth: '120px', 
                    textAlign: 'center'
                }}
            >
                Descargar
            </a>
        </div>
    );

    // Mensajes de estado de carga
    if (cargando) return <div className="text-center" style={{ padding: '50px' }}>Cargando Documentos...</div>;
    
    // ------------------------------------------------------------------------------------
    // 4. RENDERIZADO FINAL
    // ------------------------------------------------------------------------------------
    return (
        <div className="container" style={{ padding: '40px 0', maxWidth: '1000px', margin: '0 auto' }}>
            
            {/* TÍTULO RESALTADO ROJO */}
            <div style={{ 
                backgroundColor: '#DC3545', // Color Rojo
                color: 'white', 
                padding: '15px 20px', 
                borderRadius: '8px', 
                marginBottom: '40px', 
                maxWidth: '600px', 
                margin: '0 auto 40px auto', 
                textAlign: 'center', 
                border: '2px solid #0047AB', // Borde azul
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
            }}>
                <h2 style={{ fontSize: '1.8em', margin: '0', color: 'white' }}>
                    📚 Documentos y Avisos Oficiales
                </h2>
            </div>
            
            {error && (
                <div style={{ color: '#DC3545', backgroundColor: '#fdd', border: '1px solid #DC3545', padding: '10px', borderRadius: '5px', marginBottom: '20px', textAlign: 'center' }}>
                    ⚠️ {error}
                </div>
            )}

            {/* Subtítulo de Documentos de Gestión */}
            <h3 style={{ color: '#0047AB', borderBottom: '2px solid #ccc', paddingBottom: '10px', marginBottom: '30px', fontSize: '1.5em' }}>
                Documentos de Gestión (PAT, PCI, RI, PEAI, PACD)
            </h3>

            {/* Bloque principal de documentos */}
            <div>
                {documentos.length === 0 && !error ? (
                    <div className="text-center">
                        <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '5px', border: '1px solid #dee2e6' }}>
                            No hay documentos oficiales disponibles.
                        </div>
                    </div>
                ) : (
                    // Mapeamos los documentos usando el diseño de caja elegante
                    documentos.map(renderDocumentoLista)
                )}
            </div>
            
        </div>
    );
}

export default DocumentosPage;