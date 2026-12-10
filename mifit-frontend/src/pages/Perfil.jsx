// PÁGINA DE PERFIL (zona de usuario con la sesión iniciada), estilo editorial
// Enseña: saludo, cifras, cuadrante de días entrenados, gráfica de entrenos por semana,
// la meta de la semana, tus datos y tus últimos entrenamientos.
// Los entrenamientos salen de la API (los mismos que en el menú "Mis entrenamientos").
import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  entrenosPorDia,
  semanasCuadrante,
  entrenosPorSemana,
  rachaSemanas,
  kilosMovidos,
  fechaDeEntrenamiento,
  lunesDe,
  claveDia,
  fechaCorta,
  MESES_CORTOS,
} from "../data/estadisticas.js";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/perfil-editorial.css";

const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL;

const SEMANAS_CUADRANTE = 26; // medio año
const SEMANAS_GRAFICA = 12;
const META_SEMANAL = 3; // entrenos por semana que nos ponemos como meta

const numero = (n) => n.toLocaleString("es-ES");

// Tono del cuadrado según cuántos entrenos hubo ese día (0, 1, 2, 3 o más)
const nivelDia = (cuenta) => (cuenta === null ? "futuro" : Math.min(cuenta, 3));

// ---------- CUADRANTE (un cuadrado por día) ----------
const Cuadrante = ({ porDia }) => {
  const columnas = semanasCuadrante(porDia, SEMANAS_CUADRANTE);
  const diasConEntreno = columnas.flat().filter((d) => d.cuenta > 0).length;

  return (
    <section className="perfil-bloque perfil-cuadrante">
      <header className="perfil-bloque-cabecera">
        <h2>Días entrenados</h2>
        <p>
          {diasConEntreno} {diasConEntreno === 1 ? "día" : "días"} en las últimas {SEMANAS_CUADRANTE} semanas
        </p>
      </header>

      <div className="cuadrante">
        <div className="cuadrante-dias" aria-hidden="true">
          <span>L</span>
          <span />
          <span>X</span>
          <span />
          <span>V</span>
          <span />
          <span>D</span>
        </div>
        <div className="cuadrante-rejilla">
          {columnas.map((dias, i) => {
            // Ponemos el mes encima de la primera semana de cada mes
            const mes = dias[0].fecha.getMonth();
            const mesAnterior = i > 0 ? columnas[i - 1][0].fecha.getMonth() : null;
            return (
              <div key={claveDia(dias[0].fecha)} className="cuadrante-semana">
                <span className="cuadrante-mes" aria-hidden="true">
                  {mes !== mesAnterior ? MESES_CORTOS[mes] : ""}
                </span>
                {dias.map((d) => (
                  <span
                    key={claveDia(d.fecha)}
                    className={`cuadrante-dia cuadrante-dia--${nivelDia(d.cuenta)}`}
                    title={
                      d.cuenta === null
                        ? ""
                        : `${fechaCorta(d.fecha)}: ${d.cuenta} ${d.cuenta === 1 ? "entreno" : "entrenos"}`
                    }
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>

      <div className="cuadrante-leyenda" aria-hidden="true">
        <span>Menos</span>
        <span className="cuadrante-dia cuadrante-dia--0" />
        <span className="cuadrante-dia cuadrante-dia--1" />
        <span className="cuadrante-dia cuadrante-dia--2" />
        <span className="cuadrante-dia cuadrante-dia--3" />
        <span>Más</span>
      </div>
    </section>
  );
};

Cuadrante.propTypes = { porDia: PropTypes.object.isRequired };

// ---------- GRÁFICA (entrenos por semana) ----------
const Grafica = ({ porDia }) => {
  const semanas = entrenosPorSemana(porDia, SEMANAS_GRAFICA);
  const maximo = Math.max(META_SEMANAL, ...semanas.map((s) => s.cuenta));
  const [activa, setActiva] = useState(null);
  const ultima = semanas.length - 1;

  return (
    <section className="perfil-bloque perfil-grafica">
      <header className="perfil-bloque-cabecera">
        <h2>Entrenos por semana</h2>
        <p>Últimas {SEMANAS_GRAFICA} semanas · la línea marca tu meta de {META_SEMANAL}</p>
      </header>

      <div className="grafica" onMouseLeave={() => setActiva(null)}>
        <div className="grafica-zona">
          <div className="grafica-meta" style={{ bottom: `${(META_SEMANAL / maximo) * 100}%` }} aria-hidden="true">
            <span>Meta</span>
          </div>
          {semanas.map((s, i) => (
            <button
              type="button"
              key={claveDia(s.lunes)}
              className={`grafica-columna${activa === i ? " activa" : ""}`}
              onMouseEnter={() => setActiva(i)}
              onFocus={() => setActiva(i)}
              onBlur={() => setActiva(null)}
              aria-label={`Semana del ${fechaCorta(s.lunes)}: ${s.cuenta} entrenos`}
            >
              {(activa === i || (activa === null && i === ultima)) && (
                <span className="grafica-valor" style={{ bottom: `${(s.cuenta / maximo) * 100}%` }}>
                  {s.cuenta}
                </span>
              )}
              <span className="grafica-barra" style={{ height: `${(s.cuenta / maximo) * 100}%` }} />
            </button>
          ))}
        </div>
        <div className="grafica-ejes" aria-hidden="true">
          {semanas.map((s, i) => (
            <span key={claveDia(s.lunes)}>{i % 3 === 0 || i === ultima ? fechaCorta(s.lunes) : ""}</span>
          ))}
        </div>
        <p className="grafica-detalle" aria-live="polite">
          {activa !== null
            ? `Semana del ${fechaCorta(semanas[activa].lunes)}: ${semanas[activa].cuenta} ${
                semanas[activa].cuenta === 1 ? "entreno" : "entrenos"
              }`
            : "Pasa por encima de una barra para ver la semana."}
        </p>
      </div>

      {/* La misma información en tabla, para lectores de pantalla */}
      <table className="ed-solo-lectores">
        <caption>Entrenos por semana</caption>
        <tbody>
          {semanas.map((s) => (
            <tr key={claveDia(s.lunes)}>
              <th scope="row">Semana del {fechaCorta(s.lunes)}</th>
              <td>{s.cuenta}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

Grafica.propTypes = { porDia: PropTypes.object.isRequired };

// ---------- PÁGINA ----------
export const Perfil = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const usuario = user || {};
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [estado, setEstado] = useState("cargando"); // cargando | listo | error

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await fetch(`${API_URL}/entrenamiento`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setEntrenamientos(Array.isArray(data) ? data : data?.data || []);
        setEstado("listo");
      } catch {
        setEstado("error");
      }
    };
    cargar();
  }, []);

  const porDia = useMemo(() => entrenosPorDia(entrenamientos), [entrenamientos]);
  const estaSemana = entrenosPorSemana(porDia, 1)[0].cuenta;
  const racha = rachaSemanas(porDia);
  const totalEjercicios = entrenamientos.reduce((t, e) => t + (e.ejercicios || []).length, 0);
  const kilos = kilosMovidos(entrenamientos);
  const ultimos = [...entrenamientos]
    .sort((a, b) => (fechaDeEntrenamiento(b) || 0) - (fechaDeEntrenamiento(a) || 0))
    .slice(0, 5);

  const cerrarSesion = () => {
    logout();
    navigate("/login");
  };

  const datos = [
    ["Email", usuario.email],
    ["Edad", usuario.edad ? `${usuario.edad} años` : ""],
    ["Peso", usuario.peso ? `${usuario.peso} kg` : ""],
    ["Altura", usuario.altura ? `${usuario.altura} cm` : ""],
  ];

  const progresoMeta = Math.min(estaSemana / META_SEMANAL, 1);
  const lunes = lunesDe(new Date());

  return (
    <div className="ed-pagina ed-marco perfil">
      {/* CABECERA */}
      <header className="perfil-cabecera ed-ancho">
        <div>
          <h1>Hola, {usuario.nombre || "deportista"}.</h1>
          <p>{usuario.objetivo || "Aún no has escrito tu objetivo. Puedes añadirlo en Editar perfil."}</p>
        </div>
        <div className="perfil-cabecera-botones">
          <Link to="/anadir" className="ed-boton">Apuntar entrenamiento</Link>
          <Link to="/editar-perfil" className="perfil-boton-claro">Editar perfil</Link>
          <button type="button" className="perfil-boton-claro" onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </header>

      {estado === "error" && (
        <p className="perfil-aviso">
          No hemos podido cargar tus entrenamientos. Comprueba que la API está encendida y recarga la página.
        </p>
      )}

      {/* CIFRAS */}
      <dl className="perfil-cifras">
        <div>
          <dt>Entrenamientos</dt>
          <dd>{numero(entrenamientos.length)}</dd>
        </div>
        <div>
          <dt>Esta semana</dt>
          <dd>{estaSemana}</dd>
        </div>
        <div>
          <dt>Racha</dt>
          <dd>
            {racha} <small>{racha === 1 ? "semana" : "semanas"}</small>
          </dd>
        </div>
        <div>
          <dt>Ejercicios apuntados</dt>
          <dd>{numero(totalEjercicios)}</dd>
        </div>
        <div>
          <dt>Kilos movidos</dt>
          <dd>
            {numero(kilos)} <small>kg</small>
          </dd>
        </div>
      </dl>

      <div className="perfil-rejilla">
        <Cuadrante porDia={porDia} />

        {/* META DE LA SEMANA */}
        <section className="perfil-bloque perfil-meta">
          <header className="perfil-bloque-cabecera">
            <h2>Meta de la semana</h2>
            <p>Desde el lunes {fechaCorta(lunes)}</p>
          </header>
          <p className="perfil-meta-cifra">
            {estaSemana}
            <span> / {META_SEMANAL} entrenos</span>
          </p>
          <div className="perfil-meta-barra" aria-hidden="true">
            <span style={{ width: `${progresoMeta * 100}%` }} />
          </div>
          <p className="perfil-meta-texto">
            {estaSemana >= META_SEMANAL
              ? "Meta cumplida. Todo lo que hagas ahora es extra."
              : `Te ${META_SEMANAL - estaSemana === 1 ? "falta 1 entreno" : `faltan ${META_SEMANAL - estaSemana} entrenos`} para cumplirla.`}
          </p>
        </section>
      </div>

      <div className="perfil-rejilla">
        <Grafica porDia={porDia} />

        {/* ÚLTIMOS ENTRENAMIENTOS */}
        <section className="perfil-bloque perfil-ultimos">
          <header className="perfil-bloque-cabecera">
            <h2>Últimos entrenos</h2>
          </header>
          {ultimos.length === 0 ? (
            <p className="perfil-vacio">
              {estado === "cargando" ? "Cargando…" : "Todavía no has apuntado ningún entrenamiento."}
            </p>
          ) : (
            <ol>
              {ultimos.map((e) => {
                const fecha = fechaDeEntrenamiento(e);
                return (
                  <li key={e._id}>
                    <Link to={`/entrenamiento/${e._id}`}>
                      <strong>{e.titulo || "Entrenamiento"}</strong>
                      <span>
                        {fecha ? fechaCorta(fecha) : ""}
                        {` · ${(e.ejercicios || []).length} ejercicios`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>

      {/* DATOS PERSONALES */}
      <section className="perfil-bloque perfil-datos">
        <header className="perfil-bloque-cabecera perfil-bloque-cabecera--fila">
          <h2>Tus datos</h2>
          <Link to="/editar-perfil" className="ed-enlace">Editar</Link>
        </header>
        <dl>
          {datos.map(([etiqueta, valor]) => (
            <div key={etiqueta}>
              <dt>{etiqueta}</dt>
              <dd>{valor || "—"}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};
