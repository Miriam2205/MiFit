// Componente para añadir un entrenamiento completo con varios ejercicios (estilo editorial de la home)
import React, { useState } from "react"
import { Toast } from "./Toast"
import { useToast } from "../hooks/useToast"
import PropTypes from "prop-types"
import { gruposMusculares, prepararFotoSubida } from "../data/gruposMusculares.js"
import { useMediaEjercicio } from "../hooks/useMediaEjercicio.js"
import { CreditoWger } from "./CreditoWger.jsx"
import { UnMedio } from "./PaginaRutina.jsx"
import "../styles/reset.css"
import "../styles/editorial.css"
import "../styles/anadir.css"

const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL
const initialEntrenamiento = {
    titulo: "",
    nivel: "",
    material: "",
    duracion: "",
}

const initialEjercicio = {
    nombre: "",
    series: "",
    repeticiones: "",
    kg: "",
    descanso: "",
    sensaciones: "",
    grupo: "",
    imagen: "",
}

// Imagen pequeña del ejercicio en la lista (ver el orden en src/data/gruposMusculares.js)
const Miniatura = ({ ejercicio }) => {
    const media = useMediaEjercicio(ejercicio)
    if (!media.imagen && !media.video) {
        return <span className="anadir-miniatura anadir-miniatura--vacia" aria-hidden="true" />
    }
    return (
        <span className={`anadir-miniatura${media.origen === "wger" ? " media-wger" : ""}`}>
            <UnMedio video={media.video} imagen={media.imagen} nombre={ejercicio.nombre} />
        </span>
    )
}

Miniatura.propTypes = { ejercicio: PropTypes.object.isRequired }

// Vista previa de la imagen mientras rellenas el ejercicio
const VistaPrevia = ({ ejercicio }) => {
    const media = useMediaEjercicio(ejercicio, 500)
    if (!ejercicio.nombre.trim() && !ejercicio.imagen && !ejercicio.grupo) return null
    if (!media.imagen && !media.video) {
        return (
            <p className="anadir-vista-nada">
                No tenemos imagen para este ejercicio. Elige su grupo muscular o sube tu propia foto.
            </p>
        )
    }
    let texto = "Foto de su grupo muscular. Si quieres, sube la tuya."
    if (ejercicio.imagen) texto = "Tu foto."
    else if (media.origen === "catalogo" && media.parcial) texto = `Imagen parecida: "${media.catalogo.nombre}", de nuestras rutinas.`
    else if (media.origen === "catalogo") texto = media.catalogo.descripcion
    else if (media.origen === "wger") texto = `Imagen de "${media.credito.nombre}" de la biblioteca libre wger.`
    return (
        <div className="anadir-vista">
            <div className={`anadir-vista-media${media.origen === "wger" ? " media-wger" : ""}`}>
                <UnMedio video={media.video} imagen={media.imagen} nombre={ejercicio.nombre} />
            </div>
            <div>
                <p>
                    <strong>{media.origen === "catalogo" && !media.parcial ? media.catalogo.nombre : ejercicio.nombre || "Tu ejercicio"}</strong>
                    {texto}
                </p>
                <CreditoWger credito={media.credito} />
            </div>
        </div>
    )
}

VistaPrevia.propTypes = { ejercicio: PropTypes.object.isRequired }

// 1 Formulario para rellenar
export const AnadirEntrenamiento = () => {
    
    const [entrenamiento, setEntrenamiento] = useState(initialEntrenamiento);

    // 2 Formulario para añadir ejercicios y característias del entrenamiento
    const [ejercicio, setEjercicio] = useState(initialEjercicio);

    // usamos el useState para guardar la lista de ejercicios añadidos 
    const [listaEjercicios, setListaEjercicios] = useState([])
    const { toast, showToast, hideToast } = useToast("success")

    const handleChangeEntrenamiento = (e) => {
        setEntrenamiento((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    };


    const handleChangeEjercicio = (e) => {
        setEjercicio((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    };

    // Foto propia del ejercicio: la reducimos y la guardamos junto al ejercicio
    const elegirFoto = async (e) => {
        const archivo = e.target.files && e.target.files[0]
        e.target.value = ""
        if (!archivo) return
        try {
            const imagen = await prepararFotoSubida(archivo)
            setEjercicio((prev) => ({ ...prev, imagen }))
        } catch (error) {
            showToast(error.message, "error")
        }
    };

    const quitarFoto = () => setEjercicio((prev) => ({ ...prev, imagen: "" }))

    // Añadir ejercicio a la lista
    const agregarEjercicio = () => {
        if (!ejercicio.nombre.trim()) {
            showToast("Añade el nombre del ejercicio", "error")
            return
        }

        setListaEjercicios((prev) => [...prev, ejercicio])

        // Reset del ejercicio
        setEjercicio(initialEjercicio);
    };

    // Eliminar ejercicio
    const eliminarEjercicio = (index) => {
        setListaEjercicios((prev) => prev.filter((_, i) => i !== index))
    };

    // Guardar entrenamiento completo
    const guardarEntrenamiento = async () => {
        const payload = {
            ...entrenamiento,
            ejercicios: listaEjercicios,
        };

        try {
            const res = await fetch(`${API_URL}/entrenamiento`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                showToast("Entrenamiento guardado correctamente ✔");

                // Reset total
                setEntrenamiento(initialEntrenamiento);
                setListaEjercicios([]);
            } else {
                showToast("Error guardando entrenamiento", "error")
            }
        } catch (error) {
            showToast("Error conectando con el servidor", "error")
        }
    };

    // Campo de texto con su etiqueta
    const campo = (etiqueta, nombre, valor, onChange, tipo = "text") => (
        <div className="ed-campo">
            <label htmlFor={`campo-${nombre}`}>{etiqueta}</label>
            <input id={`campo-${nombre}`} className="ed-input" name={nombre} type={tipo} value={valor} onChange={onChange} />
        </div>
    )

    return (
        <div className="ed-pagina ed-marco anadir">
            {/* CABECERA */}
            <header className="anadir-cabecera ed-ancho">
                <div>
                    <h1>Nuevo entrenamiento</h1>
                </div>
                <p>Ponle nombre, apunta los ejercicios uno a uno y guárdalo. Lo tendrás siempre en el menú de entrenamientos.</p>
            </header>

            <div className="anadir-rejilla">
                {/* DATOS DEL ENTRENAMIENTO */}
                <section className="anadir-bloque">
                    <h2>Datos del entrenamiento</h2>
                    <div className="anadir-campos">
                        <div className="anadir-campo-ancho">
                            {campo("Título", "titulo", entrenamiento.titulo, handleChangeEntrenamiento)}
                        </div>
                        {campo("Nivel", "nivel", entrenamiento.nivel, handleChangeEntrenamiento)}
                        {campo("Duración (min)", "duracion", entrenamiento.duracion, handleChangeEntrenamiento, "number")}
                        <div className="anadir-campo-ancho">
                            {campo("Material", "material", entrenamiento.material, handleChangeEntrenamiento)}
                        </div>
                    </div>
                </section>

                {/* FORMULARIO DE EJERCICIOS */}
                <section className="anadir-bloque">
                    <h2>Añade ejercicios</h2>
                    <div className="anadir-campos">
                        <div className="anadir-campo-ancho">
                            {campo("Ejercicio", "nombre", ejercicio.nombre, handleChangeEjercicio)}
                        </div>
                        {campo("Series", "series", ejercicio.series, handleChangeEjercicio, "number")}
                        {campo("Repeticiones", "repeticiones", ejercicio.repeticiones, handleChangeEjercicio, "number")}
                        {campo("Kg", "kg", ejercicio.kg, handleChangeEjercicio, "number")}
                        {campo("Descanso", "descanso", ejercicio.descanso, handleChangeEjercicio, "number")}
                        <div className="anadir-campo-ancho">
                            {campo("Sensaciones", "sensaciones", ejercicio.sensaciones, handleChangeEjercicio)}
                        </div>
                        <div className="ed-campo">
                            <label htmlFor="campo-grupo">Grupo muscular</label>
                            <select id="campo-grupo" className="ed-input" name="grupo" value={ejercicio.grupo} onChange={handleChangeEjercicio}>
                                <option value="">Sin elegir</option>
                                {Object.entries(gruposMusculares).map(([clave, grupo]) => (
                                    <option key={clave} value={clave}>{grupo.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div className="ed-campo">
                            <span className="anadir-etiqueta">Tu foto (opcional)</span>
                            <div className="anadir-foto-botones">
                                <label className="anadir-subir">
                                    {ejercicio.imagen ? "Cambiar foto" : "Subir foto"}
                                    <input type="file" accept="image/*" onChange={elegirFoto} />
                                </label>
                                {ejercicio.imagen && (
                                    <button type="button" className="anadir-quitar" onClick={quitarFoto}>Quitar foto</button>
                                )}
                            </div>
                        </div>
                    </div>
                    <VistaPrevia ejercicio={ejercicio} />
                    <button type="button" className="ed-boton ed-boton--tinta anadir-boton-ejercicio" onClick={agregarEjercicio}>
                        Añadir a la lista
                    </button>
                </section>
            </div>

            {/* LISTA DE EJERCICIOS */}
            <section className="anadir-bloque anadir-lista">
                <h2>Tu entrenamiento {listaEjercicios.length > 0 && <span>({listaEjercicios.length})</span>}</h2>

                {listaEjercicios.length > 0 ? (
                    <ol>
                        {listaEjercicios.map((ej, index) => (
                            <li key={index}>
                                <span className="anadir-lista-numero">{index + 1}</span>
                                <Miniatura ejercicio={ej} />
                                <strong>{ej.nombre}</strong>
                                <span className="anadir-lista-datos">
                                    {ej.series || "–"} × {ej.repeticiones || "–"}{ej.kg ? ` · ${ej.kg} kg` : ""}
                                </span>
                                <button type="button" className="anadir-quitar" onClick={() => eliminarEjercicio(index)}>
                                    Quitar
                                </button>
                            </li>
                        ))}
                    </ol>
                ) : (
                    <p className="anadir-vacio">Aún no has añadido ningún ejercicio.</p>
                )}

                {/* GUARDAR ENTRENAMIENTO COMPLETO */}
                <button type="button" className="ed-boton anadir-guardar" onClick={guardarEntrenamiento}>
                    Guardar entrenamiento
                </button>
            </section>

            <Toast
                isVisible={toast.visible}
                message={toast.text}
                type={toast.type}
                onClose={hideToast}
            />
        </div>
    );
};

export default AnadirEntrenamiento;
