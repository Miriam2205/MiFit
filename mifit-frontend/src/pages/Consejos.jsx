import React from "react";
import PropTypes from "prop-types";
import { Link, useSearchParams } from "react-router-dom";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/guia.css";
import { articulosGuia, categoriasGuia } from "../data/guia.js";

// PÁGINA GUÍA (rutas /guia y /consejos), con el estilo editorial de la home.
// Listado de artículos en tarjetas, con filtros por categoría.
// Cada tarjeta lleva a la página completa del artículo (/guia/id-del-articulo).
// El contenido está en src/data/guia.js: edítalo allí para cambiar los artículos.

export const TarjetaArticulo = ({ articulo }) => (
  <Link to={`/guia/${articulo.id}`} className="guia-card">
    <span className="guia-card-imagen">
      <img src={articulo.imagen} alt="" loading="lazy" />
    </span>
    <h2 className="guia-card-titulo">{articulo.titulo}</h2>
    <p className="guia-card-resumen">{articulo.resumen}</p>
  </Link>
);

TarjetaArticulo.propTypes = {
  articulo: PropTypes.object.isRequired,
};

export const Consejos = () => {
  const [params, setParams] = useSearchParams();

  const claveCategoria = categoriasGuia[params.get("categoria")] ? params.get("categoria") : "todo";
  const articulos =
    claveCategoria === "todo"
      ? articulosGuia
      : articulosGuia.filter((a) => a.categoria === claveCategoria);

  const elegirCategoria = (clave) => {
    setParams(clave === "todo" ? {} : { categoria: clave }, { replace: true });
  };

  const contar = (clave) =>
    clave === "todo" ? articulosGuia.length : articulosGuia.filter((a) => a.categoria === clave).length;

  return (
    <div className="ed-pagina ed-marco guia">
      {/* CABECERA */}
      <header className="guia-cabecera ed-ancho">
        <div>
          <h1>Guía MiFit</h1>
        </div>
        <p>
          Nutrición y deporte explicados sin rodeos: para entender tu cuerpo, comer mejor y entrenar con cabeza.
        </p>
      </header>

      {/* FILTROS POR CATEGORÍA */}
      <nav className="guia-filtros" aria-label="Filtrar por categoría">
        {Object.keys(categoriasGuia).map((clave) => (
          <button
            key={clave}
            type="button"
            className={clave === claveCategoria ? "activo" : ""}
            onClick={() => elegirCategoria(clave)}
          >
            {categoriasGuia[clave].nombre}
            <span>{contar(clave)}</span>
          </button>
        ))}
        <p>{categoriasGuia[claveCategoria].descripcion}</p>
      </nav>

      {/* TARJETAS */}
      <section className="guia-bloque">
        <div className="guia-grid">
          {articulos.map((articulo) => (
            <TarjetaArticulo key={articulo.id} articulo={articulo} />
          ))}
        </div>
      </section>

      {/* AVISO */}
      <p className="guia-aviso">
        <strong>Importante:</strong> esta guía es solo informativa y no sustituye el consejo de un médico,
        nutricionista o entrenador. Si tienes alguna condición de salud, estás embarazada o tienes dudas,
        consulta con un profesional antes de cambiar tu alimentación o tu entrenamiento.
      </p>
    </div>
  );
};
