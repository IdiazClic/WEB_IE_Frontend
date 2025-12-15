import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const COLOR_PRINCIPAL = '#0047AB'; // Azul
const COLOR_SECUNDARIO = '#DC3545'; // Rojo
const TEXTO_LIMITE = 350; // Límite de caracteres para mostrar inicialmente

function InicioPage() {
    // ESTADOS
    const [showFullText, setShowFullText] = useState(false); // Estado para controlar el texto expandido
    
    // Placeholders estáticos para la renderización
    const logro = 'Institución reconocida por el MINEDU por su excelente Plan Ambiental 2024.';
    
    // 🚨 NUEVO RELATO AMPLIADO Y ENFOCADO EN COMPETENCIAS 🚨
    const relatoCompetenciasCompleto = `
        La I.E. fue fundada en 1985 bajo la dirección de la Sra. María Pérez. 
        La historia de nuestra I.E. es un compromiso constante con la excelencia educativa.
        Nuestra institución educativa se enfoca en la formación de **ciudadanos competentes y éticos**.
        Buscamos que nuestros estudiantes desarrollen habilidades clave para el siglo XXI, incluyendo el **pensamiento crítico**, 
        la **resolución de problemas** y la **creatividad** en todos los niveles.
        Enfatizamos la **competencia digital** y la **comunicación efectiva**, preparando a cada estudiante
        para liderar y contribuir al desarrollo local y nacional. Fomentamos la **identidad cultural**
        y el **compromiso ambiental** (PEAI), asegurando una educación integral basada en sólidos valores.
        El éxito de nuestros alumnos es nuestra meta.
    `;
    
    const historiaBreve = relatoCompetenciasCompleto.trim(); // Usamos el mismo texto, lo recortaremos en el renderizado.
    
    const cargando = false; 

    // Lógica para recortar el texto
    const isTooLong = historiaBreve.length > TEXTO_LIMITE;
    const displayedText = showFullText || !isTooLong
        ? historiaBreve 
        : historiaBreve.substring(0, TEXTO_LIMITE) + '...'; 
        
    const toggleText = () => {
        setShowFullText(!showFullText);
    };

    if (cargando) return <div className="text-center" style={{ padding: '50px' }}>Cargando página principal...</div>;

    // ESTILOS DE LAYOUT
    const containerStyle = {
        fontFamily: 'Arial, sans-serif',
        maxWidth: '1200px', // Limita el ancho del contenido interno
        margin: '0 auto',
        padding: '0 20px'
    };
    
    // Estilo para centrar el texto (para Aristóteles)
    const centeredTextStyle = {
        textAlign: 'center', 
        padding: '20px 0', 
        maxWidth: '800px', 
        margin: '0 auto'
    };

    // ====================================================================
    // 🛠️ FUNCIÓN PARA LA SIMULACIÓN DE IMAGEN INSTITUCIONAL
    // ====================================================================
    const renderInstitutionalImageSim = () => (
        <div style={{ 
            position: 'relative',
            width: '100%',
            height: '350px',
            background: `linear-gradient(45deg, ${COLOR_PRINCIPAL} 0%, #0066CC 100%)`, // Fondo con gradiente azul
            borderRadius: '5px',
            overflow: 'hidden',
            boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
        }}>
            {/* Elemento de diseño 1: Simulación de Ventanas/Edificio */}
            <div style={{ 
                position: 'absolute', 
                top: '30px', 
                right: '30px', 
                width: '40%', 
                height: '80%', 
                backgroundColor: 'rgba(255, 255, 255, 0.15)', // Blanco semitransparente
                borderRadius: '5px',
                border: `2px solid ${COLOR_SECUNDARIO}`
            }}></div>
            
            {/* Elemento de diseño 2: Ícono Central de Aprendizaje */}
            <div style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '30%', 
                transform: 'translate(-50%, -50%)',
                fontSize: '100px',
                color: 'white'
            }}>
                <i className="fas fa-graduation-cap"></i>
            </div>
            
            {/* Texto de Marca */}
            <div style={{ 
                position: 'absolute', 
                bottom: '20px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                color: 'white', 
                fontSize: '1.8em',
                fontWeight: 'bold',
                textAlign: 'center', 
                width: '100%' 
            }}>
                I.E. "WEB_IE"
            </div>
        </div>
    );
    
    // ====================================================================


    return (
        <div style={containerStyle}>
            
            {/* 1. SECCIÓN LOGRO DESTACADO (CAJA ROJA) */}
            <div className="text-center" style={{ marginBottom: '40px', padding: '20px 0' }}> 
                <div style={{ 
                    backgroundColor: COLOR_SECUNDARIO, 
                    color: 'white', 
                    padding: '20px', 
                    borderRadius: '8px',
                    maxWidth: '800px', 
                    margin: '0 auto',
                    border: `2px solid ${COLOR_PRINCIPAL}`, 
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    textAlign: 'center' 
                }}>
                    <h2 style={{ fontSize: '1.4em', color: 'white', marginBottom: '0' }}>
                        <span role="img" aria-label="sun">☀️</span> {logro}
                    </h2>
                </div>
            </div>
            
            {/* 2. SECCIÓN DE HISTORIA Y BIENVENIDA */}
            <div style={{ textAlign: 'center', padding: '0 0 40px 0' }}>
                
                {/* TÍTULO CENTRALIZADO */}
                <h3 style={{ color: COLOR_PRINCIPAL, fontSize: '1.5em', textAlign: 'center' }}>
                    Bienvenido a la I.E. “WEB_IE”
                </h3>
                
                {/* 🚨 TEXTO CON EXPANSOR (Reemplaza el antiguo párrafo y Link) 🚨 */}
                <p style={{ fontSize: '1.1em', lineHeight: '1.6', maxWidth: '800px', margin: '15px auto 10px auto', textAlign: 'left' }}>
                    {displayedText}
                </p>

                {/* BOTÓN MOSTRAR MÁS/MENOS */}
                {isTooLong && (
                    <div className="text-center" style={{ marginBottom: '30px' }}>
                        <button 
                            onClick={toggleText}
                            style={{ 
                                backgroundColor: COLOR_SECUNDARIO, color: 'white', border: 'none',
                                padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'
                            }}
                        >
                            {showFullText ? '▲ Mostrar Menos' : '▼ Ampliar Relato y Competencias'}
                        </button>
                    </div>
                )}
                
            <hr style={{ margin: '40px 0', borderColor: '#e0e0e0' }}/>

            {/* 3. SECCIÓN CENTRAL: FRASE Y MENSAJE */}
            <div style={centeredTextStyle}>
                
                {/* FRASE DE ARISTÓTELES */}
                <h4 style={{ color: COLOR_SECUNDARIO, fontSize: '1.2em', fontStyle: 'italic', marginBottom: '20px' }}>
                    "La excelencia no es un acto, sino un hábito."
                    <br />
                    — Aristóteles
                </h4>
                {/* ------------------------------------------------------------------ */}


                
                {/* ESPACIO DE LA IMAGEN (Simulación Gráfica) */}
                <div style={{ 
                    border: `5px solid ${COLOR_PRINCIPAL}`, 
                    borderRadius: '10px',
                    padding: '5px', 
                    maxWidth: '910px', 
                    margin: '30px auto', 
                    backgroundColor: '#f0f0f0' 
                }}>
                    {renderInstitutionalImageSim()} 
                </div>
            </div>
            
                  {/* Separador */} 

                <h3 style={{ color: COLOR_PRINCIPAL, fontSize: '1.2em' }}>
                    Utilice el menú superior para acceder a Quienes Somos, Noticias, Documentos y Contacto.
                </h3>
            </div>
            
            {/* 4. SECCIÓN DE CONTACTO/MATRÍCULA */}
            <div style={{ background: COLOR_SECUNDARIO, color: 'white', padding: '30px', textAlign: 'center', marginTop: '40px' }}>
                <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    
                    <h3 style={{ color: 'white', fontSize: '1.6em' }}>¡Solicita tu Matrícula 2026!</h3> 
                    
                    <p style={{ marginBottom: '0', color: 'white', marginTop: '10px' }}>
                        Usa nuestro canal electrónico (e-channels) para iniciar tu proceso de matrícula o renovación.
                    </p> 

                </div>
            </div>
        </div>
    );
}

export default InicioPage;