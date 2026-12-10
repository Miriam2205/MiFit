// componentes/NavBar.jsx
import '../styles/estilos-estructurales.css'
import '../styles/reset.css'
import '../styles/Home.css'
import '../styles/menu.css'
import React, { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom"
import { MdAccountCircle } from 'react-icons/md'
import { Toast } from './Toast'
import { Modal } from './ConfirmModal'
import { AvisoLogin } from './AvisoLogin'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../hooks/useToast'
import { categorias } from '../data/categorias.js'

// Usa la URL de la API desde las variables de entorno de Vite
const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL 

export const Menu = () => {
    //Estado para manejar el menu de la hamburguesa 
    const [mostrar, setMostrar] = useState(false)
    //Usamos el estado para manejar los entrenamientos y entrenamientos seleccionados
    const [entrenamientos, setEntrenamientos] = useState([])
    const [seleccionadoId, setSeleccionadoId] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    //Estado del desplegable de entrenamientos (abierto/cerrado) y el texto de la opción elegida
    const [desplegableAbierto, setDesplegableAbierto] = useState(false)
    const [seleccionadoLabel, setSeleccionadoLabel] = useState('')
    const desplegableRef = useRef(null)
    const { toast, showToast, hideToast } = useToast('info')
    const navigate = useNavigate()
    //Saber si hay sesión iniciada y mostrar el aviso de "inicia sesión" si no la hay
    const { isAuthenticated } = useAuth()
    const [mostrarAvisoLogin, setMostrarAvisoLogin] = useState(false)

    //Si no hay sesión, en vez de ir a /anadir mostramos el aviso para iniciar sesión
    const handleAnadirClick = (e) => {
        if (isAuthenticated) return
        e.preventDefault()
        setMostrar(false)
        setMostrarAvisoLogin(true)
    }

    //Grupos del desplegable: uno por cada categoría de rutinas (con sus enfoques),
    //sacados de src/data/categorias.js
    const gruposRutas = [
        ...Object.values(categorias).map((categoria) => {
            const enfoques = Object.entries(categoria.enfoques)
            return {
                titulo: categoria.titulo,
                rutas: enfoques.length === 1
                    ? [{ path: categoria.ruta, label: categoria.titulo }]
                    : enfoques.map(([clave, enfoque]) => ({
                        path: `${categoria.ruta}?enfoque=${clave}`,
                        label: enfoque.nombre
                    }))
            }
        })
    ]

    const toggleMenu = () => setMostrar(prev => !prev)

    //Cerramos el menú del móvil cada vez que cambiamos de página
    const location = useLocation()
    useEffect(() => {
        setMostrar(false)
    }, [location.pathname, location.search])

    //Esta función se ejecuta cuando el usuario elige un entrenamiento del desplegable: navega a la ruta elegida y cierra los menús
    const handleSelect = (value, label) => {
        if (!value) return

        setSeleccionadoId(value.startsWith('/entrenamiento/') ? value.split('/').pop() : null)
        setSeleccionadoLabel(label)
        navigate(value)
        setDesplegableAbierto(false)
        setMostrar(false)
    }

    //Cierra el desplegable al hacer clic fuera de él o al pulsar Escape
    useEffect(() => {
        if (!desplegableAbierto) return
        const cerrarSiFuera = (e) => {
            if (desplegableRef.current && !desplegableRef.current.contains(e.target)) setDesplegableAbierto(false)
        }
        const cerrarConEscape = (e) => { if (e.key === 'Escape') setDesplegableAbierto(false) }
        document.addEventListener('mousedown', cerrarSiFuera)
        document.addEventListener('keydown', cerrarConEscape)
        return () => {
            document.removeEventListener('mousedown', cerrarSiFuera)
            document.removeEventListener('keydown', cerrarConEscape)
        }
    }, [desplegableAbierto])

    //Esta función abre una confirmación visual antes de borrar el entrenamiento seleccionado.
    const handleDelete = () => {
        if (!seleccionadoId) {
            showToast('Selecciona un entrenamiento para borrar', 'info')
            return
        }

        setShowDeleteModal(true)
    }

    const confirmDelete = async () => {
        try {
            const res = await fetch(`${API_URL}/entrenamiento/${seleccionadoId}`, { method: 'DELETE' })
            if (!res.ok) throw new Error('Error al borrar')

            setEntrenamientos(prev => prev.filter(ent => ent._id !== seleccionadoId))
            setSeleccionadoId(null)
            setSeleccionadoLabel('')
            showToast('Entrenamiento borrado correctamente', 'success')
        } catch (error) {
            console.error('Error borrando entrenamiento:', error)
            showToast('No se pudo borrar el entrenamiento', 'error')
        } finally {
            setShowDeleteModal(false)
        }
    }

    // Cargar entrenamientos desde la API, por eso vemos una petición de fetch a la API para obetner todos los entrenamientos. Esos datos los convierte en json y guarda los entrenamientos en el estado
    const cargarEntrenamientos = async () => {
        try {
            const res = await fetch(`${API_URL}/entrenamiento`)
            const data = await res.json()
            
            const lista = Array.isArray(data) ? data : data?.data || []
            setEntrenamientos(lista)
        } catch (error) {
            console.error("Error cargando entrenamientos:", error)
        }
    }

    useEffect(() => {
        cargarEntrenamientos()
    }, [])

    return (
        <header className='Header'>
            <nav className='Navbar'>
                <Link to="/">
                    <img src="/logomifit.svg?v=2" alt="MiFit" className='logoMifit' />
                </Link>

                {/*Botón que se muestra cuando la pantalla es pequeña y muestra el menú hamburguesa*/}
                <button
                    className={`hamburguesa ${mostrar ? 'is-active' : ''}`}
                    onClick={toggleMenu}
                >
                    <span className='bar'></span>
                    <span className='bar'></span>
                    <span className='bar'></span>
                </button>

                {/*Fondo oscuro detrás del menú del móvil: al pulsarlo se cierra el menú*/}
                <div className={`menu-fondo ${mostrar ? 'open' : ''}`} onClick={() => setMostrar(false)} aria-hidden="true" />

                <ul className={`menu-list ${mostrar ? 'open' : ''}`}>

                    

                    {/* Menú desplegable de Entrenamientos.  */}
                    <li className="submenu-container">
                        <div className="entrenamiento-select-wrapper">
                            {/* Botón que abre y cierra el desplegable. Muestra el entrenamiento elegido o "Entrenamientos" */}
                            <div className={`entrenamientos-dropdown ${desplegableAbierto ? 'abierto' : ''}`} ref={desplegableRef}>
                                <button
                                    type="button"
                                    className="entrenamiento-select"
                                    onClick={() => setDesplegableAbierto(prev => !prev)}
                                    aria-haspopup="listbox"
                                    aria-expanded={desplegableAbierto}
                                >
                                    <span className="entrenamiento-select-texto">{seleccionadoLabel || 'Entrenamientos'}</span>
                                    <span className="entrenamiento-chevron">▾</span>
                                </button>

                                {desplegableAbierto && (
                                    <div className="entrenamientos-panel" role="listbox">
                                        <button type="button" className="panel-ver-todos" onClick={() => handleSelect('/entrenamientos', 'Ver todos')}>
                                            Ver todos los entrenamientos <span>→</span>
                                        </button>

                                        {/* Grupos de rutas (una por categoría con sus enfoques) que mostramos con un map */}
                                        {gruposRutas.map((grupo) => (
                                            <React.Fragment key={grupo.titulo}>
                                                <p className="panel-titulo">{grupo.titulo}</p>
                                                <div className="panel-grid">
                                                    {grupo.rutas.map((ruta) => (
                                                        <button type="button" key={ruta.path} className="panel-opcion" onClick={() => handleSelect(ruta.path, ruta.label)}>
                                                            {ruta.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </React.Fragment>
                                        ))}

                                        {/* Aparte de las rutas rápidas tenemos acceso a los entrenamientos que nosotros mismos hemos creado previamente en añadirEntrenamiento */}
                                        <p className="panel-titulo">Mis entrenamientos</p>
                                        {entrenamientos.length === 0 ? (
                                            <p className="panel-vacio">Aún no has creado ninguno</p>
                                        ) : (
                                            <div className="panel-lista">
                                                {entrenamientos.slice(0, 20).map(ent => (
                                                    <button
                                                        type="button"
                                                        key={ent._id}
                                                        className={`panel-opcion ${seleccionadoId === ent._id ? 'seleccionada' : ''}`}
                                                        onClick={() => handleSelect(`/entrenamiento/${ent._id}`, ent.titulo)}
                                                    >
                                                        {ent.titulo}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <button type="button" className="entrenamiento-delete" onClick={handleDelete} disabled={!seleccionadoId}
                            >Borrar</button>
                        </div>
                    </li>

                    <li><NavLink to="/anadir" onClick={handleAnadirClick}>Añadir entrenamiento</NavLink></li>
                    <li><NavLink to="/guia">Guía</NavLink></li>
                    <li><NavLink to="/comunidad">Comunidad</NavLink></li>

                    <li>
                        <NavLink to="/perfil" className="usuario-link">
                            <MdAccountCircle style={{ fontSize: '58px', marginRight: '0' }} />
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <Modal
                isOpen={showDeleteModal}
                title="Borrar entrenamiento"
                message="¿Seguro que quieres borrar este entrenamiento? Esta acción no se puede deshacer."
                confirmText="Sí, borrar"
                cancelText="Cancelar"
                onConfirm={confirmDelete}
                onCancel={() => setShowDeleteModal(false)}
            />

            <AvisoLogin isOpen={mostrarAvisoLogin} onClose={() => setMostrarAvisoLogin(false)} />

            <Toast
                isVisible={toast.visible}
                message={toast.text}
                type={toast.type}
                onClose={hideToast}
            />
        </header>
    )
}
