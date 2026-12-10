import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../componentes/Toast';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../hooks/useToast';
import '../styles/reset.css'
import '../styles/editorial.css'
import '../styles/perfil-editorial.css'

const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL

export const EditarPerfil = () => {
    const navigate = useNavigate()
    const { token, userId, user: authUser, updateUser } = useAuth()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const { toast, showToast, hideToast } = useToast('success')
    const edadInputRef = useRef(null)
    const redirectTimeoutRef = useRef(null)
    const [user, setUser] = useState({
        nombre: '',
        email: '',
        edad: '',
        peso: '',
        altura: '',
        objetivo: ''
    })

    // Cargar datos del usuario desde el contexto global
    useEffect(() => {
        if (authUser) {
            setUser(prev => ({
                ...prev,
                ...authUser,
            }))
        }

        edadInputRef.current?.focus()

        return () => {
            if (redirectTimeoutRef.current) {
                window.clearTimeout(redirectTimeoutRef.current)
            }
        }
    }, [authUser])

    // Manejar cambios en los inputs
    const handleChange = (e) => {
        const { name, value } = e.target
        setUser(prev => ({
            ...prev,
            [name]: value
        }))
    }

    // Enviar actualización del usuario
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            if (!token || !userId) {
                setError('Sesión expirada. Por favor inicia sesión de nuevo.')
                navigate('/login')
                return
            }

            const response = await fetch(`${API_URL}/usuario/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    nombre: user.nombre || undefined,
                    edad: user.edad ? parseInt(user.edad) : undefined,
                    peso: user.peso ? parseInt(user.peso) : undefined,
                    altura: user.altura ? parseInt(user.altura) : undefined,
                    objetivo: user.objetivo || undefined
                })
            })

            if (!response.ok) {
                const data = await response.json()
                console.error('Error response:', data)
                throw new Error(data.message || 'Error al actualizar el perfil')
            }

            const data = await response.json()
            
            // Actualizar el usuario en el contexto global
            updateUser(data.data)
            
            showToast('Perfil actualizado correctamente', 'success')
            redirectTimeoutRef.current = window.setTimeout(() => {
                navigate('/perfil')
            }, 1200)
        } catch (error) {
            setError(error.message)
            console.error('Error actualizando perfil:', error)
        } finally {
            setLoading(false)
        }
    }

    // Campo con su etiqueta
    const campo = (etiqueta, nombre, props = {}) => (
        <div className="ed-campo">
            <label htmlFor={nombre}>{etiqueta}</label>
            <input id={nombre} name={nombre} className="ed-input" value={user[nombre] ?? ''} onChange={handleChange} {...props} />
        </div>
    )

    return (
        <div className="ed-pagina ed-marco perfil">
            <header className="perfil-cabecera ed-ancho">
                <div>
                    <h1>Editar perfil</h1>
                    <p>Tu edad, peso, altura y objetivo. El nombre y el email no se pueden cambiar.</p>
                </div>
                <div className="perfil-cabecera-botones">
                    <button type="button" className="perfil-boton-claro" onClick={() => navigate('/perfil')}>Volver</button>
                </div>
            </header>

            {error && <p className="perfil-aviso">{error}</p>}

            <section className="perfil-bloque">
                <form className="editar-perfil-form" onSubmit={handleSubmit}>
                    {campo('Nombre', 'nombre', { type: 'text', disabled: true })}
                    <div className="editar-perfil-ancho-2">
                        {campo('Email', 'email', { type: 'email', disabled: true })}
                    </div>
                    {campo('Edad', 'edad', { type: 'number', placeholder: 'Ej: 25', ref: edadInputRef })}
                    {campo('Peso (kg)', 'peso', { type: 'number', placeholder: 'Ej: 75' })}
                    {campo('Altura (cm)', 'altura', { type: 'number', placeholder: 'Ej: 180' })}
                    <div className="ed-campo editar-perfil-ancho">
                        <label htmlFor="objetivo">Objetivo</label>
                        <textarea
                            id="objetivo"
                            name="objetivo"
                            className="ed-input"
                            value={user.objetivo ?? ''}
                            onChange={handleChange}
                            placeholder="Describe tu objetivo de entrenamiento"
                            rows="4"
                        ></textarea>
                    </div>
                    <button type="submit" className="ed-boton editar-perfil-guardar" disabled={loading}>
                        {loading ? 'Guardando…' : 'Guardar cambios'}
                    </button>
                </form>
            </section>

            <Toast
                isVisible={toast.visible}
                message={toast.text}
                type={toast.type}
                onClose={hideToast}
            />
        </div>
    )
}

export default EditarPerfil
