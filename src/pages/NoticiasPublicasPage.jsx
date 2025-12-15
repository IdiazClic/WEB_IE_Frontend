import React, { useState, useEffect } from 'react';
import axios from 'axios'; 

// 🚨 LÍNEA ELIMINADA: La variable API_URL NO debe declararse aquí para evitar el error de inicialización (Cannot access API_URL before initialization). 🚨

const MESES_ESPANOL = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", 
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const groupNewsByMonth = (news) => {
    return news.reduce((acc, noticia) => {
        const date = new Date(noticia.fecha_pub);
        const monthIndex = date.getMonth();
        const year = date.getFullYear();
        const monthKey = `${MESES_ESPANOL[monthIndex]} ${year}`;

        if (!acc[monthKey]) {
            acc[monthKey] = [];
        }
        acc[monthKey].push(noticia);
        return acc;
    }, {});
};


// --- Componente Principal ---
function NoticiasPublicasPage() {
    const [noticias, setNoticias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Lógica de carga de noticias
    useEffect(() => {
        const fetchDatos = async () => {
            setCargando(true);
            setError(null);
            
            // 🚨 SOLUCIÓN: Declaramos API_URL DENTRO del useEffect 🚨
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

            try {
                const endpoint = '/noticias'; 
                
                const response = await axios.get(`${API_URL}${endpoint}`);
                
                setNoticias(response.data); 
                
            } catch (err) {
                const errMessage = 'No se pudieron cargar las noticias. Revise su Backend.';
                console.error("Error al obtener datos:", err);
                setError(errMessage);
            } finally {
                setCargando(false);
            }
        };
        fetchDatos();
    }, []);

    const groupedNews = groupNewsByMonth(noticias);
    const monthsOrder = MESES_ESPANOL.slice(2, 12); 

    if (cargando) return <div className="text-center" style={{ padding: '50px' }}>Cargando Noticias y Eventos...</div>;
    if (error) return <div className="text-center" style={{ color: 'var(--color-secundario)', padding: '50px', fontSize: '1.2em', fontWeight: 'bold' }}>{error}</div>;

    
    return (
        <div className="container" style={{ padding: '40px 0', maxWidth: '1000px', margin: '0 auto' }}>
            
            <div style={{ 
                backgroundColor: 'var(--color-secundario)', color: 'red', padding: '15px 20px', 
                borderRadius: '8px', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto', 
                textAlign: 'center', border: '2px solid var(--color-principal)', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
            }}>
                <h2 style={{ fontSize: '1.8em', margin: '0', color: 'white' }}>
                    📢 Noticias y Eventos Escolares
                </h2>
            </div>
            
            {/* ... (Resto del código de renderizado de noticias) ... */}

             {/* BLOQUE DE NOTICIAS GENERALES */}
            {noticias.length > 0 && (
                <div style={{ marginBottom: '50px', borderBottom: '1px solid #ccc', paddingBottom: '20px' }}>
                    <h3 style={{ color: 'var(--color-secundario)', marginBottom: '15px', textAlign: 'center' }}>
                        Último Comunicado Importante
                    </h3>
                    
                    {noticias.slice(0, 1).map((n) => (
                        <div 
                            key={n.id} 
                            style={{ 
                                border: '1px solid #ddd', 
                                borderRadius: '10px', 
                                padding: '20px',
                                backgroundColor: 'white',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                maxWidth: '700px',
                                margin: '10px auto',
                                textAlign: 'left'
                            }}
                        >
                            {n.imagen_url && 
                                <img src={n.imagen_url} alt={n.titulo} style={{ maxWidth: '100%', height: 'auto', maxHeight: '250px', objectFit: 'cover', borderRadius: '5px', marginBottom: '15px' }} />
                            }
                            
                            <h3 style={{ color: 'var(--color-principal)', margin: '0 0 10px 0' }}>{n.titulo}</h3>
                            <p style={{ fontSize: '1em', color: 'var(--color-texto-oscuro)', margin: 0 }}>
                                {n.resumen || n.contenido_html}
                            </p>
                            <span style={{ fontSize: '0.8em', color: '#6c757d', display: 'block', marginTop: '10px' }}>
                                Publicado el: {new Date(n.fecha_pub).toLocaleDateString('es-PE')}
                            </span>
                        </div>
                    ))}
                </div>
            )}
            
            <h3 style={{ color: 'var(--color-principal)', borderBottom: '2px solid #ccc', paddingBottom: '10px', marginBottom: '30px' }}>
                Calendario de Actividades
            </h3>

            {/* SECCIONES AGRUPADAS POR MES */}
            {noticias.length === 0 ? (
                <div className="text-center">
                    <p>Actualmente no hay noticias o eventos publicados.</p>
                </div>
            ) : (
                monthsOrder.map(month => {
                    const monthKey = `${month} ${new Date().getFullYear()}`;
                    const monthNews = groupedNews[monthKey] || [];

                    if (monthNews.length === 0) {
                        return (
                            <div key={month} style={{ marginBottom: '30px', padding: '15px', border: '1px solid #eee', borderRadius: '8px' }}>
                                <h4 style={{ color: 'var(--color-secundario)', margin: 0 }}>{month}</h4>
                                <p style={{ fontSize: '0.9em' }}>Aún no hay actividades publicadas para este mes.</p>
                            </div>
                        );
                    }

                    return (
                        <div key={month} style={{ marginBottom: '50px', borderBottom: '2px solid var(--color-principal)', paddingBottom: '20px' }}>
                            <h4 style={{ color: 'var(--color-secundario)', marginBottom: '15px', fontSize: '1.4em' }}>{month}</h4>
                            
                            {monthNews.map((n) => (
                                <div 
                                    key={n.id} 
                                    style={{ 
                                        border: '1px solid #ddd', 
                                        borderRadius: '10px', 
                                        padding: '20px',
                                        marginBottom: '20px',
                                        backgroundColor: 'white',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                        maxWidth: '700px',
                                        margin: '10px auto',
                                        textAlign: 'left'
                                    }}
                                >
                                    {n.imagen_url && 
                                        <img src={n.imagen_url} alt={n.titulo} style={{ maxWidth: '100%', height: 'auto', maxHeight: '250px', objectFit: 'cover', borderRadius: '5px', marginBottom: '15px' }} />
                                    }
                                    
                                    <h3 style={{ color: 'var(--color-principal)', margin: '0 0 10px 0' }}>{n.titulo}</h3>
                                    <p style={{ fontSize: '1em', color: 'var(--color-texto-oscuro)', margin: 0 }}>
                                        {n.resumen || n.contenido_html}
                                    </p>
                                    <span style={{ fontSize: '0.8em', color: '#6c757d', display: 'block', marginTop: '10px' }}>
                                        Publicado el: {new Date(n.fecha_pub).toLocaleDateString('es-PE')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default NoticiasPublicasPage;