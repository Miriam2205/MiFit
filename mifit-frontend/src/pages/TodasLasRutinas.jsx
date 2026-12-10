// pages/TodasLasRutinas.jsx
// "Ver todos los entrenamientos": todas las rutinas de la web en forma de tabla, como un horario.
// Cada fila es un enfoque y cada columna un nivel: pulsas la casilla y vas directa a esa rutina.
// Se construye a partir de src/data/categorias.js, así que si añades una rutina allí, sale aquí sola.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { categorias } from "../data/categorias.js";
import { fotoDeEnfoque, enlaceRutina } from "../data/resumenRutinas.js";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/todas-rutinas.css";

const NIVELES = [
  { clave: "todos", nombre: "Todos" },
  { clave: "facil", nombre: "Fácil" },
  { clave: "intermedio", nombre: "Intermedio" },
  { clave: "dificil", nombre: "Difícil" },
];

export const TodasLasRutinas = () => {
  const { isAuthenticated } = useAuth();
  const [categoriaElegida, setCategoriaElegida] = useState("todas");
  const [nivelElegido, setNivelElegido] = useState("todos");

  const lista = Object.entries(categorias).filter(
    ([clave]) => categoriaElegida === "todas" || clave === categoriaElegida
  );

  return (
    <div className="ed-pagina ed-marco todas">
      {/* AVISO PARA INICIAR SESIÓN (solo sin sesión) */}
      {!isAuthenticated && (
        <p className="todas-aviso ed-mono ed-ancho">
          ¿Quieres guardar tus propios entrenamientos?
          <Link to="/login">Inicia sesión</Link>
          <Link to="/register">Crea una cuenta</Link>
        </p>
      )}

      {/* CABECERA */}
      <header className="todas-cabecera ed-ancho">
        <div>
          <h1>Todas las rutinas</h1>
        </div>
        <p>
          Cada fila es una rutina y cada columna, su nivel. Pulsa la casilla que quieras y entras directa a los
          ejercicios.
        </p>
      </header>

      {/* FILTROS */}
      <div className="todas-filtros">
        <div className="todas-filtro" role="group" aria-label="Filtrar por bloque">
          <button
            type="button"
            className={categoriaElegida === "todas" ? "activo" : ""}
            onClick={() => setCategoriaElegida("todas")}
          >
            Todo
          </button>
          {Object.entries(categorias).map(([clave, categoria]) => (
            <button
              key={clave}
              type="button"
              className={categoriaElegida === clave ? "activo" : ""}
              onClick={() => setCategoriaElegida(clave)}
            >
              {categoria.titulo}
            </button>
          ))}
        </div>

        <div className="todas-filtro" role="group" aria-label="Resaltar un nivel">
          {NIVELES.map((n) => (
            <button
              key={n.clave}
              type="button"
              className={nivelElegido === n.clave ? "activo" : ""}
              onClick={() => setNivelElegido(n.clave)}
            >
              {n.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* UNA SECCIÓN POR CATEGORÍA */}
      {lista.map(([claveCat, categoria]) => {
        const enfoques = Object.entries(categoria.enfoques);
        return (
          <section key={claveCat} className="todas-bloque">
            <header className="todas-bloque-cabecera">
              <img src={categoria.foto} alt="" loading="lazy" />
              <div>
                <h2>
                  <Link to={categoria.ruta}>{categoria.titulo}</Link>
                </h2>
              </div>
            </header>

            <div className="todas-tabla">
              {/* Encabezado de columnas */}
              <div className="todas-tabla-cabecera ed-mono" aria-hidden="true">
                <span>Rutina</span>
                <span>Fácil</span>
                <span>Intermedio</span>
                <span>Difícil</span>
              </div>

              {enfoques.map(([claveEnf, enfoque]) => (
                <div key={claveEnf} className="todas-fila">
                  <Link to={enlaceRutina(categoria, claveEnf)} className="todas-fila-nombre">
                    <img src={fotoDeEnfoque(enfoque, categoria.foto)} alt="" loading="lazy" />
                    <div>
                      <h3>{enfoques.length === 1 ? categoria.titulo : enfoque.nombre}</h3>
                      <p>{enfoque.descripcion}</p>
                    </div>
                  </Link>

                  {Object.entries(enfoque.niveles).map(([claveNivel, rutina]) => {
                    const apagada = nivelElegido !== "todos" && nivelElegido !== claveNivel;
                    return (
                      <Link
                        key={claveNivel}
                        to={enlaceRutina(categoria, claveEnf, claveNivel)}
                        className={`todas-casilla todas-casilla--${claveNivel}${apagada ? " apagada" : ""}`}
                      >
                        <span className="todas-casilla-nivel">{rutina.nivel}</span>
                        <span className="ed-mono">{rutina.duracion}</span>
                        <span className="todas-casilla-material">{rutina.material}</span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default TodasLasRutinas;
