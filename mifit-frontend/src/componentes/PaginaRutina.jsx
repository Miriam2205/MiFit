import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/rutina.css";

// PÁGINA COMÚN PARA TODAS LAS RUTINAS (estilo editorial, igual que la home)
// Todas las rutinas siguen el orden CATEGORÍA -> ENFOQUE -> NIVEL (ver src/data/categorias.js).
// Recibe el título, la foto de la portada y los enfoques (cada uno con sus niveles).
// Si solo hay un enfoque, no se muestran las pestañas de enfoque.
// Cada rutina puede tener "ejercicios" (una lista) o "dias" (varios días con su lista).

const dosCifras = (n) => String(n).padStart(2, "0");

// Un solo vídeo o imagen (también se usa en Añadir entrenamiento y en el detalle de tus entrenamientos)
export const UnMedio = ({ video, imagen, nombre }) =>
  video ? (
    <video src={video} poster={imagen || undefined} autoPlay muted loop playsInline />
  ) : (
    <img src={imagen} alt={nombre} loading="lazy" />
  );

// Imagen o vídeo de cada ejercicio (si no hay ninguno, sale un hueco)
// En las superseries puedes poner "video2" o "imagen2" y se ven los dos ejercicios lado a lado
export const MediaEjercicio = ({ ejercicio }) => {
  if ((ejercicio.video || ejercicio.imagen) && (ejercicio.video2 || ejercicio.imagen2)) {
    return (
      <div className="rut-media-doble">
        <UnMedio video={ejercicio.video} imagen={ejercicio.imagen} nombre={ejercicio.nombre} />
        <UnMedio video={ejercicio.video2} imagen={ejercicio.imagen2} nombre={ejercicio.nombre} />
      </div>
    );
  }
  if (ejercicio.video || ejercicio.imagen) {
    return <UnMedio video={ejercicio.video} imagen={ejercicio.imagen} nombre={ejercicio.nombre} />;
  }
  return <div className="rut-media-vacia ed-mono">Vídeo próximamente</div>;
};

const esSuave = (tipo) => tipo === "Calentamiento" || tipo === "Vuelta a la calma";

// Un ejercicio
const Ejercicio = ({ ejercicio, numero }) => (
  <article className={`rut-ejercicio${esSuave(ejercicio.tipo) ? " rut-ejercicio--suave" : ""}`}>
    <div className="rut-media">
      <MediaEjercicio ejercicio={ejercicio} />
    </div>

    <div className="rut-ejercicio-info">
      <h2>{ejercicio.nombre}</h2>
      <p className="rut-ejercicio-descripcion">{ejercicio.descripcion}</p>

      <dl className="rut-ejercicio-datos">
        <div><dt className="ed-mono">Series</dt><dd>{ejercicio.series}</dd></div>
        <div><dt className="ed-mono">Repeticiones</dt><dd>{ejercicio.repeticiones}</dd></div>
        <div><dt className="ed-mono">Descanso</dt><dd>{ejercicio.descanso}</dd></div>
      </dl>

      {ejercicio.pasos && ejercicio.pasos.length > 0 && (
        <div className="rut-instrucciones">
          <div>
            <h3 className="ed-mono">Cómo hacerlo</h3>
            <ol>
              {ejercicio.pasos.map((paso) => (
                <li key={paso}>{paso}</li>
              ))}
            </ol>
          </div>
          {(ejercicio.consejo || ejercicio.error) && (
            <div className="rut-notas">
              {ejercicio.consejo && (
                <p className="rut-nota rut-nota--consejo">
                  <strong className="ed-mono">Consejo</strong>
                  {ejercicio.consejo}
                </p>
              )}
              {ejercicio.error && (
                <p className="rut-nota rut-nota--error">
                  <strong className="ed-mono">Evita</strong>
                  {ejercicio.error}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  </article>
);

// Lista de ejercicios (con o sin días)
// Si la rutina tiene varios días, salen pestañas (Día 1, Día 2...) y solo se ven los ejercicios del día elegido
const ListaEjercicios = ({ rutina }) => {
  const [diaActivo, setDiaActivo] = useState(0);
  const arriba = useRef(null);

  if (rutina.dias) {
    const dia = rutina.dias[diaActivo] || rutina.dias[0];
    const elegirDia = (i) => {
      setDiaActivo(i);
      if (arriba.current) arriba.current.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    return (
      <>
        {rutina.dias.length > 1 && (
          <nav className="rut-dias" ref={arriba}>
            {rutina.dias.map((d, i) => {
              const [numero, foco] = d.nombre.split(": ");
              return (
                <button
                  key={d.nombre}
                  type="button"
                  className={i === diaActivo ? "activo" : ""}
                  onClick={() => elegirDia(i)}
                >
                  <span className="ed-mono">{numero}</span>
                  {foco && <strong>{foco}</strong>}
                </button>
              );
            })}
          </nav>
        )}
        {dia.ejercicios.map((ejercicio, i) => (
          <Ejercicio key={`${dia.nombre}-${i}`} ejercicio={ejercicio} numero={i + 1} />
        ))}
      </>
    );
  }
  return rutina.ejercicios.map((ejercicio, i) => (
    <Ejercicio key={`${ejercicio.nombre}-${i}`} ejercicio={ejercicio} numero={i + 1} />
  ));
};

// Imagen de cada nivel: la que pongas en "imagenNivel" o, si no hay,
// la "foto" del enfoque o, si tampoco hay, la del primer ejercicio principal de esa rutina
const imagenDeNivel = (rutina, enfoque, clave) => {
  if (enfoque && enfoque.fotosNivel && enfoque.fotosNivel[clave]) return enfoque.fotosNivel[clave];
  if (rutina.imagenNivel) return rutina.imagenNivel;
  if (enfoque && enfoque.foto) return enfoque.foto;
  const lista = rutina.dias ? rutina.dias.flatMap((dia) => dia.ejercicios) : rutina.ejercicios;
  const principal = lista.find((e) => e.imagen && !esSuave(e.tipo));
  return (principal || lista.find((e) => e.imagen) || {}).imagen || "";
};

const contarEjercicios = (rutina) =>
  rutina.dias
    ? rutina.dias.reduce((total, dia) => total + dia.ejercicios.length, 0)
    : rutina.ejercicios.length;

export const PaginaRutina = ({ titulo, foto, intro, rutinas, enfoques }) => {
  const [params] = useSearchParams();
  const { pathname } = useLocation();

  // ENFOQUES (opcional): por ejemplo en Pierna -> completa, cuádriceps, glúteo.
  const clavesEnfoque = enfoques ? Object.keys(enfoques) : [];
  const claveEnfoque = enfoques
    ? (enfoques[params.get("enfoque")] ? params.get("enfoque") : clavesEnfoque[0])
    : null;
  const enfoque = enfoques ? enfoques[claveEnfoque] : null;
  const hayVariosEnfoques = clavesEnfoque.length > 1;
  const rutinasActuales = enfoque ? enfoque.niveles : rutinas;

  const niveles = Object.keys(rutinasActuales); // facil, intermedio, dificil
  const claveNivel = params.get("nivel");
  const rutina = rutinasActuales[claveNivel];
  const siguienteNivel = rutina ? niveles[niveles.indexOf(claveNivel) + 1] : null;

  // Enlaces que conservan el enfoque elegido
  const enlace = (nivel, enf = claveEnfoque) => {
    const partes = [];
    if (enf) partes.push(`enfoque=${enf}`);
    if (nivel) partes.push(`nivel=${nivel}`);
    return partes.length ? `${pathname}?${partes.join("&")}` : pathname;
  };

  return (
    <div className="ed-pagina ed-marco rut">
      {/* ================= PORTADA ================= */}
      <header className="rut-portada ed-ancho" style={{ backgroundImage: `url('${foto}')` }}>
        <div className="rut-portada-texto">
          <nav className="rut-migas ed-mono" aria-label="Estás en">
            <Link to="/entrenamientos">Entrenamientos</Link>
            <span>/</span>
            <Link to={pathname}>{titulo}</Link>
            {hayVariosEnfoques && (
              <>
                <span>/</span>
                <Link to={enlace(null)}>{enfoque.nombre}</Link>
              </>
            )}
            {rutina && (
              <>
                <span>/</span>
                <span>{rutina.nivel}</span>
              </>
            )}
          </nav>
          <h1>{rutina && hayVariosEnfoques ? enfoque.nombre : titulo}</h1>
          <p>{rutina ? rutina.resumen : intro}</p>
        </div>

        {rutina && (
          <dl className="rut-cifras ed-mono">
            <div><dt>Nivel</dt><dd>{rutina.nivel}</dd></div>
            <div>
              <dt>{rutina.dias ? "Días" : "Ejercicios"}</dt>
              <dd>{dosCifras(rutina.dias ? rutina.dias.length : contarEjercicios(rutina))}</dd>
            </div>
            <div><dt>Duración</dt><dd>{rutina.duracion}</dd></div>
          </dl>
        )}
      </header>

      {rutina ? (
        <>
          {/* ================= BARRA DE NIVEL ================= */}
          <div className="rut-barra">
            <Link to={enlace(null)} className="rut-barra-volver">← Todos los niveles</Link>
            <span className="rut-barra-material ed-mono">Material: {rutina.material}</span>
            <nav className="rut-barra-niveles" aria-label="Cambiar de nivel">
              {niveles.map((clave) => (
                <NavLink
                  key={clave}
                  to={enlace(clave)}
                  className={`rut-nivel-boton rut-nivel-boton--${clave}${clave === claveNivel ? " activo" : ""}`}
                >
                  {rutinasActuales[clave].nivel}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* ================= EJERCICIOS ================= */}
          <ListaEjercicios key={`${claveEnfoque}-${claveNivel}`} rutina={rutina} />

          {/* ================= FINAL ================= */}
          <section className="rut-final">
            {siguienteNivel ? (
              <>
                <h2>¿Se te ha quedado corta?</h2>
                <Link to={enlace(siguienteNivel)} className="ed-boton">
                  Pasar a {rutinasActuales[siguienteNivel].nivel.toLowerCase()}
                </Link>
              </>
            ) : (
              <>
                <h2>Has llegado al nivel más alto.</h2>
                <Link to="/entrenamientos" className="ed-boton">Ver otras rutinas</Link>
              </>
            )}
            <Link to={enlace(null)} className="ed-enlace">Volver a los niveles</Link>
          </section>
        </>
      ) : (
        /* ================= ELEGIR ENFOQUE Y NIVEL ================= */
        <section className="rut-bloque">
          {hayVariosEnfoques && (
            <nav className="rut-enfoques" aria-label="Enfoque">
              {clavesEnfoque.map((clave, i) => (
                <Link
                  key={clave}
                  to={enlace(null, clave)}
                  className={`rut-enfoque${clave === claveEnfoque ? " activo" : ""}`}
                >
                  <span className="ed-mono">{dosCifras(i + 1)}</span>
                  <strong>{enfoques[clave].nombre}</strong>
                  <small>{enfoques[clave].descripcion}</small>
                </Link>
              ))}
            </nav>
          )}

          <header className="rut-bloque-cabecera">
            <h2>¿Cómo de fuerte hoy?</h2>
          </header>

          {/* Una tarjeta por nivel, como las del carrusel de la home */}
          <ol className="rut-niveles">
            {niveles.map((clave) => {
              const r = rutinasActuales[clave];
              return (
                <li key={clave} className={`rut-tarjeta rut-tarjeta--${clave}`}>
                  <img className="rut-tarjeta-foto" src={imagenDeNivel(r, enfoque, clave)} alt="" loading="lazy" />
                  <div className="rut-tarjeta-texto">
                    <h3>
                      <span className="rut-tarjeta-marca" aria-hidden="true" />
                      {r.nivel}
                    </h3>
                    <p>{r.resumen}</p>
                    <div className="rut-tarjeta-datos">
                      <span>{r.dias ? `${r.dias.length} días` : `${contarEjercicios(r)} ejercicios`}</span>
                      <span>{r.material}</span>
                    </div>
                    <div className="rut-tarjeta-pie">
                      <strong>{r.duracion}</strong>
                      <Link to={enlace(clave)} className="rut-tarjeta-boton">
                        Empezar
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
};

PaginaRutina.propTypes = {
  titulo: PropTypes.string.isRequired,
  foto: PropTypes.string.isRequired,
  intro: PropTypes.string,
  rutinas: PropTypes.object,
  enfoques: PropTypes.object,
};

export default PaginaRutina;
