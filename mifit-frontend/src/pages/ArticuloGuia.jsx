import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/guia.css";
import { articulosGuia, categoriasGuia, buscarArticulo } from "../data/guia.js";
import { TarjetaArticulo } from "./Consejos.jsx";

// PÁGINA DE CADA ARTÍCULO (ruta /guia/id-del-articulo), con el estilo editorial de la home.
// Portada grande con la foto, texto completo, puntos clave, fuente y artículos relacionados.
// El contenido está en src/data/guia.js

export const ArticuloGuia = () => {
  const { id } = useParams();
  const articulo = buscarArticulo(id);

  // Al cambiar de artículo, volver arriba del todo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!articulo) {
    return (
      <div className="ed-pagina ed-marco guia">
        <section className="guia-bloque guia-no-encontrado">
          <h1>No hemos encontrado este artículo</h1>
          <Link to="/guia" className="ed-boton">Volver a la guía</Link>
        </section>
      </div>
    );
  }

  const categoria = categoriasGuia[articulo.categoria];
  const relacionados = articulosGuia
    .filter((a) => a.categoria === articulo.categoria && a.id !== articulo.id)
    .slice(0, 3);

  return (
    <div className="ed-pagina ed-marco guia">
      {/* PORTADA */}
      <header className="articulo-portada ed-ancho" style={{ backgroundImage: `url('${articulo.imagen}')` }}>
        <div className="articulo-portada-texto">
          <nav className="articulo-migas ed-mono" aria-label="Estás en">
            <Link to="/guia">Guía</Link>
            <span>/</span>
            <Link to={`/guia?categoria=${articulo.categoria}`}>{categoria.nombre}</Link>
            <span>/</span>
            <span>{articulo.tema}</span>
          </nav>
          <h1>{articulo.titulo}</h1>
          <p>{articulo.resumen}</p>
        </div>
      </header>

      {/* CUERPO DEL ARTÍCULO */}
      <article className="articulo-cuerpo">
        <div className="articulo-columna">
          {articulo.texto &&
            articulo.texto.map((parrafo) => (
              <p key={parrafo} className="articulo-parrafo">{parrafo}</p>
            ))}

          <section className="articulo-puntos">
            <h2>Lo más importante</h2>
            <ul>
              {articulo.puntos.map((punto) => (
                <li key={punto}>{punto}</li>
              ))}
            </ul>
          </section>

          {articulo.clave && (
            <p className="articulo-clave">
              <strong className="ed-mono">La clave</strong>
              {articulo.clave}
            </p>
          )}

          {articulo.fuente && (
            <p className="articulo-fuente">
              Fuente:{" "}
              <a href={articulo.fuente.url} target="_blank" rel="noopener noreferrer">
                {articulo.fuente.nombre}
              </a>
            </p>
          )}

          <p className="articulo-aviso">
            <strong>Importante:</strong> esta información es orientativa y no sustituye el consejo de un profesional
            de la salud.
          </p>

          <Link to={`/guia?categoria=${articulo.categoria}`} className="ed-enlace">
            Volver a {categoria.nombre.toLowerCase()}
          </Link>
        </div>
      </article>

      {/* RELACIONADOS */}
      {relacionados.length > 0 && (
        <section className="guia-bloque guia-bloque--papel">
          <h2 className="guia-bloque-titulo">Sigue leyendo</h2>
          <div className="guia-grid">
            {relacionados.map((a) => (
              <TarjetaArticulo key={a.id} articulo={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ArticuloGuia;
