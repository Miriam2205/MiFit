// componentes/AvisoLogin.jsx
// Aviso que aparece cuando alguien sin sesión pulsa "Añadir entrenamiento".
// Le invita a iniciar sesión (o crear cuenta) para poder guardar entrenamientos personalizados.
import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useNavigate } from 'react-router-dom'
import '../styles/aviso-login.css'

export const AvisoLogin = ({ isOpen, onClose }) => {
    const navigate = useNavigate()

    // Cerrar el aviso con la tecla Escape
    useEffect(() => {
        if (!isOpen) return
        const cerrarConEscape = (e) => { if (e.key === 'Escape') onClose() }
        document.addEventListener('keydown', cerrarConEscape)
        return () => document.removeEventListener('keydown', cerrarConEscape)
    }, [isOpen, onClose])

    if (!isOpen) return null

    const irA = (ruta) => {
        onClose()
        navigate(ruta)
    }

    return (
        <div className="aviso-login-fondo" role="presentation" onClick={onClose}>
            <div
                className="aviso-login-tarjeta"
                role="dialog"
                aria-modal="true"
                aria-labelledby="aviso-login-titulo"
                onClick={(e) => e.stopPropagation()}
            >
                <button type="button" className="aviso-login-cerrar" onClick={onClose} aria-label="Cerrar aviso">×</button>

                <span className="aviso-login-icono" aria-hidden="true">🏋️</span>
                <h3 id="aviso-login-titulo">¿Quieres añadir un entrenamiento personalizado?</h3>
                <p>Inicia sesión para crear tus propios entrenamientos y tenerlos siempre guardados.</p>

                <button type="button" className="aviso-login-boton" onClick={() => irA('/login')}>
                    Iniciar sesión
                </button>
                <p className="aviso-login-registro">
                    ¿Aún no tienes cuenta?{' '}
                    <button type="button" className="aviso-login-enlace" onClick={() => irA('/register')}>Regístrate</button>
                </p>
            </div>
        </div>
    )
}

AvisoLogin.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
}

export default AvisoLogin
