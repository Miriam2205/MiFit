// DETALLE DE UN ENTRENAMIENTO GUARDADO (el que creaste en "Añadir entrenamiento")
// Mismo estilo editorial que las páginas de rutina (abdominales, pierna...).
// Cada ejercicio enseña su imagen: la foto que subió la persona, la del ejercicio parecido de
// nuestras rutinas, la de wger.de o la de su grupo muscular (ver src/data/gruposMusculares.js).
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useParams, useNavigate } from "react-router-dom";
import { useMediaEjercicio } from "../hooks/useMediaEjercicio.js";
import { CreditoWger } from "../componentes/CreditoWger.jsx";
import { UnMedio } from "../componentes/PaginaRutina.jsx";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/rutina.css";
import "../styles/detalle-entrenamiento.css";

const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL;

// Un ejercicio del entrenamiento, con la imagen del catálogo si la hay
const EjercicioGuardado = ({ ejercicio }) => {
  const { imagen, video, catalogo: delCatalogo, origen, credito } = useMediaEjercicio(ejercicio);

  const datos = [
    ["Series", ejercicio.series],
    ["Repeticiones", ejercicio.repeticiones],
    ["Kg", ejercicio.kg],
    ["Descanso", ejercicio.descanso],
  ].filter(([, valor]) => valor !== undefined && valor !== null && valor !== "");

  return (
    <article className="rut-ejercicio">
      <div className="detalle-media">
        <div className={`rut-media${origen === "wger" ? " media-wger" : ""}`}>
          {imagen || video ? (
            <UnMedio imagen={imagen} video={video} nombre={ejercicio.nombre} />
          ) : (
            <div className="rut-media-vacia">Sin imagen para este ejercicio</div>
          )}
        </div>
        <CreditoWger credito={credito} />
      </div>

      <div className="rut-ejercicio-info">
        <h2>{ejercicio.nombre}</h2>
        {(ejercicio.descripcion || (delCatalogo && delCatalogo.descripcion)) && (
          <p className="rut-ejercicio-descripcion">{ejercicio.descripcion || delCatalogo.descripcion}</p>
        )}

        {datos.length > 0 && (
          <dl className="rut-ejercicio-datos">
            {datos.map(([etiqueta, valor]) => (
              <div key={etiqueta}>
                <dt className="ed-mono">{etiqueta}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        )}

        {(ejercicio.sensaciones || (delCatalogo && delCatalogo.pasos)) && (
          <div className="rut-instrucciones">
            {delCatalogo && delCatalogo.pasos && delCatalogo.pasos.length > 0 && (
              <div>
                <h3 className="ed-mono">Cómo hacerlo</h3>
                <ol>
                  {delCatalogo.pasos.map((paso) => (
                    <li key={paso}>{paso}</li>
                  ))}
                </ol>
              </div>
            )}
            {ejercicio.sensaciones && (
              <div className="rut-notas">
                <p className="rut-nota rut-nota--consejo">
                  <strong className="ed-mono">Tus sensaciones</strong>
                  {ejercicio.sensaciones}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

EjercicioGuardado.propTypes = {
  ejercicio: PropTypes.object.isRequired,
};

export const DetalleEntrenamiento = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Cargamos el entrenamiento cada vez que cambia el id
  useEffect(() => {
    const cargarEntrenamiento = async () => {
      setCargando(true);
      try {
        const res = await fetch(`${API_URL}/entrenamiento/${id}`);
        if (!res.ok) throw new Error("No hemos podido cargar el entrenamiento");
        const data = await res.json();
        setEntrenamiento(data.data || data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    cargarEntrenamiento();
  }, [id]);

  // Mensajes de carga, error o entrenamiento no encontrado
  const mensaje = cargando
    ? "Cargando…"
    : error
      ? error
      : !entrenamiento
        ? "No hemos encontrado este entrenamiento"
        : null;

  if (mensaje) {
    return (
      <div className="ed-pagina ed-marco rut detalle">
        <section className="detalle-mensaje">
          <p>{mensaje}</p>
        </section>
      </div>
    );
  }

  const ejercicios = entrenamiento.ejercicios || [];
  const cifras = [
    ["Ejercicios", ejercicios.length],
    ["Nivel", entrenamiento.nivel],
    ["Duración", entrenamiento.duracion ? `${entrenamiento.duracion} min` : ""],
    ["Material", entrenamiento.material],
  ].filter(([, valor]) => valor !== undefined && valor !== null && valor !== "");

  return (
    <div className="ed-pagina ed-marco rut detalle">
      {/* CABECERA */}
      <header className="detalle-cabecera ed-ancho">
        <button type="button" className="detalle-volver" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <h1>{entrenamiento.titulo || "Mi entrenamiento"}</h1>
        {cifras.length > 0 && (
          <dl className="detalle-cifras">
            {cifras.map(([etiqueta, valor]) => (
              <div key={etiqueta}>
                <dt>{etiqueta}</dt>
                <dd>{valor}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {/* EJERCICIOS */}
      {ejercicios.length > 0 ? (
        <div className="detalle-ejercicios">
          {ejercicios.map((ejercicio, i) => (
            <EjercicioGuardado key={`${ejercicio.nombre}-${i}`} ejercicio={ejercicio} />
          ))}
        </div>
      ) : (
        <section className="detalle-mensaje">
          <p>Este entrenamiento todavía no tiene ejercicios.</p>
        </section>
      )}
    </div>
  );
};
