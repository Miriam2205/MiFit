// pages/Inicio.jsx
// PÁGINA DE INICIO (HOME) con estilo editorial: fondo papel, bloques de color plano,
// titulares grandes y etiquetas en letra monoespaciada.
// Las categorías y los números salen solos de src/data/categorias.js
// y los artículos de src/data/guia.js.
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { categorias } from "../data/categorias.js";
import { articulosGuia } from "../data/guia.js";
import { rutinasDeCategoria, enlaceRutina } from "../data/resumenRutinas.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useAlVer } from "../hooks/useAlVer.js";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/inicio.css";

// Foto grande de la portada
const FOTO_PORTADA = "/running hero.jpg";

// Artículos de la Guía que salen en la home (los "id" de src/data/guia.js)
const ARTICULOS_DESTACADOS = ["primero-la-tecnica", "plato-equilibrado", "dias-de-entrenamiento-por-semana"];

// Cinta de texto de arriba
const Cinta = () => {
  const frases = [
    "Rutinas gratis con vídeo",
    ...Object.values(categorias).map((c) => c.titulo),
    "Tres niveles en cada rutina",
    "En casa, en el gimnasio o en el parque",
  ];
  const texto = frases.join("  ·  ");
  return (
    <div className="ed-cinta ed-mono ed-ancho" aria-hidden="true">
      <div className="ed-cinta-pista">
        <span>{texto}</span>
        <span>{texto}</span>
      </div>
    </div>
  );
};

// Bloque "Cómo funciona": al llegar a él, una curva sube de izquierda a derecha
// y cada paso se enciende cuando la curva pasa por su punto.
// Cada paso tiene su posición en la curva (x e y en %, de 0 a 100).
const PASOS = [
  { texto: "Elige un bloque: abdominales, pierna, torso…", x: 6, y: 62 },
  { texto: "Afina con un enfoque, si quieres.", x: 40, y: 40 },
  { texto: "Y elige: fácil, intermedio o difícil.", x: 74, y: 16 },
];
const DURACION_CURVA = 2.4; // segundos que tarda en dibujarse

const Metodo = () => {
  const [ref, visible] = useAlVer(0.4);
  return (
    <section ref={ref} className={`inicio-metodo${visible ? " visible" : ""}`}>
      <div className="inicio-metodo-grafico" style={{ "--duracion": `${DURACION_CURVA}s` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {/* Pasa por los tres puntos de los pasos */}
          <path
            d="M0 70 C2 67 4 64 6 62 S28 46 40 40 S64 23 74 16 S94 5 100 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol>
          {PASOS.map((paso, i) => (
            <li
              key={paso.texto}
              style={{
                "--x": `${paso.x}%`,
                "--y": `${paso.y}%`,
                "--retraso": `${0.2 + (paso.x / 100) * DURACION_CURVA}s`,
              }}
            >
              <span className="inicio-metodo-punto" aria-hidden="true" />
              <span className="inicio-metodo-texto">
                {paso.texto}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

// Carrusel de categorías: una tarjeta con foto por categoría, con sus rutinas (enfoques)
const Carrusel = () => {
  const pista = useRef(null);

  // Mueve el carrusel una tarjeta a la izquierda (-1) o a la derecha (1)
  const mover = (direccion) => {
    const el = pista.current;
    if (!el) return;
    const tarjeta = el.querySelector(".inicio-tarjeta");
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 10 : el.clientWidth * 0.8;
    el.scrollBy({ left: direccion * paso, behavior: "smooth" });
  };

  return (
    <section className="inicio-carrusel">
      <header className="inicio-bloque-cabecera inicio-bloque-cabecera--fila">
        <h2>¿Por dónde empiezas hoy?</h2>
        <div className="inicio-carrusel-controles">
          <button type="button" onClick={() => mover(-1)} aria-label="Anterior">←</button>
          <button type="button" onClick={() => mover(1)} aria-label="Siguiente">→</button>
        </div>
      </header>

      <ol className="inicio-carrusel-pista" ref={pista}>
        {Object.entries(categorias).map(([clave, categoria]) => {
          const enfoques = Object.entries(categoria.enfoques);
          return (
            <li key={clave} className="inicio-tarjeta">
              <img className="inicio-tarjeta-foto" src={categoria.foto} alt="" loading="lazy" />
              <div className="inicio-tarjeta-texto">
                <h3>{categoria.titulo}</h3>
                {enfoques.length > 1 ? (
                  <div className="inicio-tarjeta-enfoques">
                    {enfoques.map(([claveEnf, enfoque]) => (
                      <Link key={claveEnf} to={enlaceRutina(categoria, claveEnf)}>
                        {enfoque.nombre}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p>{enfoques[0][1].descripcion}</p>
                )}
                <div className="inicio-tarjeta-pie">
                  <span>
                    <strong>{rutinasDeCategoria(categoria)}</strong> rutinas
                  </span>
                  <Link to={categoria.ruta} className="inicio-tarjeta-boton">
                    Ver rutinas
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export const Inicio = () => {
  const { isAuthenticated } = useAuth();

  const destacados = ARTICULOS_DESTACADOS.map((id) => articulosGuia.find((a) => a.id === id)).filter(Boolean);
  const articulos = destacados.length ? destacados : articulosGuia.slice(0, 3);

  return (
    <div className="ed-pagina ed-marco inicio">
      <Cinta />

      {/* ================= PORTADA ================= */}
      <section className="inicio-portada ed-ancho" style={{ backgroundImage: `url('${FOTO_PORTADA}')` }}>
        <div className="inicio-portada-texto">
          <h1 className="inicio-titulo">
            Sigue
            <br />
            sumando.
          </h1>
          <p className="inicio-portada-intro">
            Entrenamientos explicados ejercicio a ejercicio, con vídeo, series y descansos. Empieza por el que te
            apetezca y sube de nivel cuando tu cuerpo lo pida.
          </p>
          <div className="inicio-portada-botones">
            <Link to="/entrenamientos" className="ed-boton">
              Ver las rutinas
            </Link>
            {isAuthenticated ? (
              <Link to="/anadir" className="inicio-portada-enlace">
                Apuntar mi entrenamiento
              </Link>
            ) : (
              <Link to="/register" className="inicio-portada-enlace">
                Crear cuenta
              </Link>
            )}
          </div>
        </div>

      </section>

      {/* ================= CARRUSEL DE CATEGORÍAS ================= */}
      <Carrusel />

      {/* ================= MÉTODO + CUENTA ================= */}
      <div className="inicio-dos">
        <Metodo />

        <section className="inicio-cuenta">
          {isAuthenticated ? (
            <>
              <h2>¿Has entrenado hoy? Déjalo apuntado.</h2>
              <p>Tus entrenamientos quedan guardados en el menú para repetirlos cuando quieras.</p>
              <div className="inicio-cuenta-botones">
                <Link to="/anadir" className="ed-boton">Añadir entrenamiento</Link>
              </div>
            </>
          ) : (
            <>
              <h2>Apunta lo que haces. Mira todo lo que sumas.</h2>
              <p>Con una cuenta puedes guardar tus propios entrenamientos y volver a ellos cuando quieras.</p>
              <div className="inicio-cuenta-botones">
                <Link to="/register" className="ed-boton">Crear cuenta</Link>
                <Link to="/login" className="ed-enlace">Ya tengo cuenta</Link>
              </div>
            </>
          )}
        </section>
      </div>

      {/* ================= GUÍA ================= */}
      <section className="inicio-guia">
        <header className="inicio-bloque-cabecera inicio-bloque-cabecera--fila">
          <h2>Para leer entre series</h2>
          <Link to="/guia" className="ed-enlace">Toda la guía</Link>
        </header>

        <div className="inicio-articulos">
          {articulos.map((a) => (
            <Link key={a.id} to={`/guia/${a.id}`} className="inicio-articulo">
              <img src={a.imagen} alt="" loading="lazy" />
              <h3>{a.titulo}</h3>
              <p>{a.resumen}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Inicio;
