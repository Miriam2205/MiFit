// AYUDAS PARA RESUMIR LAS RUTINAS (las usan la home y "Ver todos los entrenamientos")
// Todo sale de src/data/categorias.js, así que los números se actualizan solos.
import { categorias } from "./categorias.js";

// Lista de ejercicios de una rutina (tenga días o no)
const ejerciciosDe = (rutina) => (rutina.dias ? rutina.dias.flatMap((dia) => dia.ejercicios) : rutina.ejercicios);

// Foto de un enfoque: su "foto", la "imagenNivel" del primer nivel o, si no hay, la del primer ejercicio principal con foto
export const fotoDeEnfoque = (enfoque, fotoCategoria) => {
  if (enfoque.foto) return enfoque.foto;
  for (const rutina of Object.values(enfoque.niveles)) {
    if (rutina.imagenNivel) return rutina.imagenNivel;
    const conFoto = ejerciciosDe(rutina).find(
      (e) => e.imagen && e.tipo !== "Calentamiento" && e.tipo !== "Vuelta a la calma"
    );
    if (conFoto) return conFoto.imagen;
  }
  return fotoCategoria;
};

// Número de rutinas (un enfoque con 3 niveles = 3 rutinas)
export const rutinasDeCategoria = (categoria) =>
  Object.values(categoria.enfoques).reduce((total, enf) => total + Object.keys(enf.niveles).length, 0);

export const totalRutinas = () =>
  Object.values(categorias).reduce((total, cat) => total + rutinasDeCategoria(cat), 0);

export const totalCategorias = () => Object.keys(categorias).length;

// Número de ejercicios distintos que hay en todas las rutinas
export const totalEjercicios = () => {
  const nombres = new Set();
  Object.values(categorias).forEach((cat) =>
    Object.values(cat.enfoques).forEach((enf) =>
      Object.values(enf.niveles).forEach((rutina) =>
        ejerciciosDe(rutina).forEach((e) => {
          if (e.tipo !== "Calentamiento" && e.tipo !== "Vuelta a la calma") nombres.add(e.nombre);
        })
      )
    )
  );
  return nombres.size;
};

// Enlace a un enfoque (y nivel, si se pasa). Si la categoría solo tiene un enfoque, no hace falta ponerlo.
export const enlaceRutina = (categoria, claveEnfoque, claveNivel) => {
  const partes = [];
  if (Object.keys(categoria.enfoques).length > 1) partes.push(`enfoque=${claveEnfoque}`);
  if (claveNivel) partes.push(`nivel=${claveNivel}`);
  return partes.length ? `${categoria.ruta}?${partes.join("&")}` : categoria.ruta;
};

// Dos cifras: 1 -> "01"
export const dosCifras = (n) => String(n).padStart(2, "0");
