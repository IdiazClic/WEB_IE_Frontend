import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'; 
const COLOR_PRINCIPAL = '#0047AB'; // Azul
const COLOR_SECUNDARIO = '#DC3545'; // Rojo

function QuienesSomosPage() {
    // ESTADOS BÁSICOS y LÓGICA DE VISIBILIDAD
    const [settings, setSettings] = useState(null);
    const [activeTab, setActiveTab] = useState('mision'); 
    const [showFullHistory, setShowFullHistory] = useState(false); 
    const cargando = false; 

    // Datos de prueba para garantizar la visualización
    const defaultSettings = { 
        mision: 'Somos una institución educativa que forma estudiantes con sólidos valores y competencias académicas, comprometidos con el desarrollo local, enfocada en la excelencia y el bienestar integral de la comunidad educativa.', 
        vision: 'Ser una institución líder en la UGEL 02, reconocida por su excelencia educativa, innovación pedagógica y solidez en la formación ciudadana, proyectada al 2030.', 
        historia_detallada: 'La I.E. fue fundada en 1985 bajo la dirección de la Sra. María Pérez, con el objetivo de brindar educación de calidad en La Esperanza. Desde entonces, nuestra historia es un compromiso constante con la excelencia educativa y el progreso de nuestra comunidad. A lo largo de los años, hemos ampliado nuestra infraestructura y adoptado nuevas metodologías para adaptarnos a los retos del siglo XXI. Curabitur sodales ligula in libero. Curabitur sodales ligula in libero.',
        directoras: {
            "2010-2015": "Sra. Elena P. Rivas",
            "2016-2022": "Lic. María G. Torres",
            "2023-Actual": "Dra. Sofía R. Cárdenas"
        }
    };
    
    const finalSettings = settings || defaultSettings;
    
    // Lógica para expandir/contraer la historia
    const historyContent = finalSettings.historia_detallada;
    const isTooLong = historyContent.length > 300; 
    
    const displayedHistory = showFullHistory || !isTooLong
        ? historyContent 
        : historyContent.substring(0, 300) + '...'; 
        
    const toggleHistory = () => {
        setShowFullHistory(!showFullHistory);
    };

    // --- Estilos para los Cuadros de Misión/Visión ---
    const cardStyle = {
        padding: '30px', margin: '15px', border: '1px solid #e0e0e0', borderRadius: '10px',
        cursor: 'pointer', flex: 1, boxShadow: '0 4px 8px rgba(0,0,0,0.05)', transition: 'all 0.3s'
    };
    const activeCardStyle = {
        ...cardStyle, backgroundColor: COLOR_PRINCIPAL, color: 'white',
        fontWeight: 'bold', transform: 'translateY(-5px)',
    };
    
    if (cargando) return <div className="text-center" style={{ padding: '50px' }}>Cargando datos institucionales...</div>;
    
    // ------------------------------------------------------------------------------------
    // FUNCIÓN DE RENDERIZADO DE LA IMAGEN DE DIRECTORA SIMULADA
    // ------------------------------------------------------------------------------------
    const renderDirectoraImageSim = (periodo) => {
        // Usamos un color distinto para cada directora (simulación)
        const colors = ['#0047AB', '#DC3545', '#444444'];
        const index = Object.keys(finalSettings.directoras).indexOf(periodo) % colors.length;
        const color = colors[index];

        return (
            <div style={{
                width: '100%',
                height: '200px',
                backgroundColor: color,
                borderRadius: '5px',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <i className="fas fa-user-tie" style={{ fontSize: '70px', color: 'white' }}></i>
            </div>
        );
    };


    return (
        <div className="container" style={{ padding: '40px 0', maxWidth: '1000px' }}>
            
            {/* 🚨 TÍTULO RESALTADO CON FONDO ROJO Y MARCO 🚨 */}
            <div style={{ 
                backgroundColor: COLOR_SECUNDARIO, color: 'white', padding: '15px 20px', 
                borderRadius: '8px', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto', 
                textAlign: 'center', border: `2px solid ${COLOR_PRINCIPAL}`, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
            }}>
                <h2 style={{ fontSize: '1.8em', margin: '0', color: 'white' }}>
                    🏅 Quiénes Somos y Nuestra Identidad 
                </h2>
            </div>

            {/* 1. SECCIÓN MISIÓN, VISIÓN Y CUADROS GRANDES */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
                
                {/* Cuadro Misión (Interactividad) */}
                <div 
                    style={activeTab === 'mision' ? activeCardStyle : cardStyle}
                    onClick={() => setActiveTab('mision')}
                >
                    <h3>{activeTab === 'mision' ? '🎯 Nuestra Misión' : 'Misión'}</h3>
                    <p style={{ color: activeTab === 'mision' ? 'white' : '#444444' }}>
                        {finalSettings.mision}
                    </p>
                </div>

                {/* Cuadro Visión (Interactividad) */}
                <div 
                    style={activeTab === 'vision' ? activeCardStyle : cardStyle}
                    onClick={() => setActiveTab('vision')}
                >
                    <h3>{activeTab === 'vision' ? '🔭 Nuestra Visión' : 'Visión'}</h3>
                    <p style={{ color: activeTab === 'vision' ? 'white' : '#444444' }}>
                        {finalSettings.vision}
                    </p>
                </div>
            </div>

            {/* 2. SIMULACIÓN DE IMAGEN INSTITUCIONAL/LOGROS */}
            <div style={{
                marginTop: '40px',
                padding: '30px',
                backgroundColor: '#F8F8F8', // Fondo gris claro
                borderRadius: '12px',
                boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '800px', 
                margin: '40px auto 50px auto' // Centrar
            }}>
                
                {/* Contenedor del Ícono de Logro Grande */}
                <div style={{
                    backgroundColor: COLOR_SECUNDARIO, // Color Rojo
                    borderRadius: '50%', 
                    padding: '25px',
                    marginBottom: '20px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
                }}>
                    <i className="fas fa-trophy" style={{ fontSize: '45px', color: 'white' }}></i>
                </div>

                {/* Título de la Misión/Logro */}
                <h3 style={{ 
                    color: COLOR_PRINCIPAL, // Color azul principal
                    fontSize: '1.8em', 
                    marginBottom: '10px' 
                }}>
                    Liderando la Excelencia Educativa
                </h3>
                
                {/* Texto de Apoyo */}
                <p style={{ 
                    color: '#6c757d', 
                    fontSize: '1.1em', 
                    maxWidth: '90%' 
                }}>
                    Fomentamos el desarrollo integral de estudiantes con sólidos valores y competencias académicas, proyectados al éxito y al bienestar local.
                </p>
            </div>

            {/* 3. HISTORIA DE LA INSTITUCIÓN */}
            <h3 style={{ borderBottom: `2px solid ${COLOR_PRINCIPAL}`, paddingBottom: '10px', marginBottom: '20px' }}>
                📜 Historia de la I.E.
            </h3>
            
            {/* TEXTO CORTO DE INTRODUCCIÓN Y EXPANSOR */}
            <p style={{ marginBottom: '15px', maxWidth: '900px', margin: '0 auto 20px auto', textAlign: 'left' }}>
                {displayedHistory} 
            </p>

            {/* BOTÓN MOSTRAR MÁS/MENOS */}
            {isTooLong && (
                <div className="text-center" style={{ marginBottom: '50px' }}>
                    <button 
                        onClick={toggleHistory}
                        style={{ 
                            backgroundColor: COLOR_SECUNDARIO, color: 'white', border: 'none',
                            padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'
                        }}
                    >
                        {showFullHistory ? '▲ Mostrar Menos' : '▼ Leer Historia Completa'}
                    </button>
                </div>
            )}

            <hr style={{ margin: '50px 0' }}/>
            
            {/* 4. DIRECTORAS QUE PASARON POR LA I.E. */}
            <h3 style={{ borderBottom: `2px solid ${COLOR_PRINCIPAL}`, paddingBottom: '10px', marginBottom: '30px' }}>
                👩‍🏫 Directoras de la Institución
            </h3>

            {/* Cuadrícula para Directoras (GRID de 3 cuadros con SIMULACIÓN) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
                
                {Object.entries(finalSettings.directoras).map(([periodo, nombre]) => {

                    return (
                        <div key={periodo} className="text-center" style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                            
                            {/* SIMULACIÓN DE IMAGEN PROFESIONAL */}
                            {renderDirectoraImageSim(periodo)} 
                            
                            <p style={{ fontWeight: 'bold', margin: '5px 0', color: COLOR_PRINCIPAL }}>{nombre}</p>
                            
                            <p style={{ fontSize: '0.9em', color: '#666' }}>Periodo: {periodo}</p>
                        </div>
                    );
                })}
                
            </div>
            {/* FIN DE DIRECTORAS */}

        </div>
    );
}

export default QuienesSomosPage;