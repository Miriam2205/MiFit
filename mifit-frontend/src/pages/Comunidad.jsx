import React from "react";
import "../styles/reset.css";
import "../styles/editorial.css";
import "../styles/Comunidad.css";

// PÁGINA COMUNIDAD, con el estilo editorial de la home.
// Tenemos tres arrays (publicaciones, retos y ranking) para simular un portal de comunidad tipo red social.
// Luego hacemos un map de cada uno para mostrarlos.
const usuarios = [
  { id: 1, usuario: "Ana G.", imagen: "/anauser.jpg", texto: "Terminé el reto de 50 flexiones diarias.", likes: 42, comentarios: 12 },
  { id: 2, usuario: "Carlos M.", imagen: "/usuario.jpg", texto: "Rutina rápida de HIIT 20 min para mañanas.", likes: 28, comentarios: 7 },
  { id: 3, usuario: "Lucía R.", imagen: "/luciauser.jpg", texto: "De 0 a 4 dominadas estrictas en 5 semanas.", likes: 35, comentarios: 9 },
];

const retos = [
  { id: 1, titulo: "Reto Core 14 días", progreso: 60 },
  { id: 2, titulo: "Pasos semanales", progreso: 45 },
  { id: 3, titulo: "Flexiones en 30 días", progreso: 72 },
];

const ranking = [
  { id: 1, nombre: "Patri", puntos: 980 },
  { id: 2, nombre: "Mario", puntos: 920 },
  { id: 3, nombre: "Alba", puntos: 905 },
];

export const Comunidad = () => {
  return (
    <div className="ed-pagina ed-marco comunidad">
      {/* CABECERA */}
      <header className="comunidad-cabecera ed-ancho">
        <div>
          <h1>Comunidad</h1>
        </div>
        <p>Lo que comparten otras personas que entrenan, los retos en marcha y quién va primero este mes.</p>
      </header>

      <div className="comunidad-rejilla">
        {/* PUBLICACIONES */}
        <section className="comunidad-bloque comunidad-publicaciones">
          <h2>Publicaciones</h2>
          {usuarios.map((user) => (
            <article key={user.id} className="comunidad-post">
              <img src={user.imagen} alt={user.usuario} className="comunidad-avatar" />
              <div>
                <strong>{user.usuario}</strong>
                <p>{user.texto}</p>
                <span className="comunidad-post-datos">
                  {user.likes} me gusta · {user.comentarios} comentarios
                </span>
              </div>
            </article>
          ))}
        </section>

        <div className="comunidad-lateral">
          {/* RETOS */}
          <section className="comunidad-bloque comunidad-retos">
            <h2>Retos</h2>
            {retos.map((reto) => (
              <div key={reto.id} className="comunidad-reto">
                <div className="comunidad-reto-cabecera">
                  <strong>{reto.titulo}</strong>
                  <span>{reto.progreso}%</span>
                </div>
                <div className="comunidad-barra">
                  <div className="comunidad-barra-progreso" style={{ width: `${reto.progreso}%` }} />
                </div>
              </div>
            ))}
          </section>

          {/* RANKING */}
          <section className="comunidad-bloque comunidad-ranking">
            <h2>Ranking</h2>
            <ol>
              {ranking.map((persona, i) => (
                <li key={persona.id}>
                  <span className="comunidad-puesto">{i + 1}</span>
                  <strong>{persona.nombre}</strong>
                  <span>{persona.puntos} pts</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
};
