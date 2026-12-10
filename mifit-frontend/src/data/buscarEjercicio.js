// BUSCAR UN EJERCICIO DEL CATÁLOGO POR SU NOMBRE
// Cuando alguien apunta un ejercicio en "Añadir entrenamiento" escribe el nombre a mano
// (por ejemplo "sentadillas con barra" o "press de banca"). Aquí buscamos en el catálogo
// (src/data/ejercicios.js) el ejercicio que más se parece, para poder enseñar su imagen,
// su descripción y cómo se hace. Si no se parece a ninguno, devuelve null.
import { ejercicios } from "./ejercicios.js";

// Palabras que no ayudan a distinguir un ejercicio de otro
const PALABRAS_VACIAS = new Set(["de", "del", "con", "a", "al", "en", "la", "el", "los", "las", "y", "o", "una", "un", "para"]);

// Otras formas de llamar a algunos ejercicios (lo que escribe la gente -> palabra del catálogo)
const SINONIMOS = {
  squat: "sentadilla",
  sentadillas: "sentadilla",
  bench: "banca",
  banco: "banca",
  pullup: "dominada",
  "pull-up": "dominada",
  pullups: "dominada",
  pushup: "flexion",
  "push-up": "flexion",
  pushups: "flexion",
  lagartija: "flexion",
  lagartijas: "flexion",
  deadlift: "muerto",
  zancada: "zancada",
  lunge: "zancada",
  lunges: "zancada",
  abdominal: "crunch",
  abdominales: "crunch",
  dips: "fondo",
  gemelo: "pantorrilla",
  gemelos: "pantorrilla",
  jalon: "jalon",
  biceps: "biceps",
  curl: "curl",
};

// "Sentadillas Búlgaras" -> ["sentadilla", "bulgara"]
export const palabras = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // quita tildes
    .replace(/[^a-z0-9ñ\s-]/g, " ")
    .split(/\s+/)
    .filter((p) => p && !PALABRAS_VACIAS.has(p))
    .map((p) => SINONIMOS[p] || p)
    .map(singular);

// Plural a singular: "flexiones" -> "flexion", "dominadas" -> "dominada", "burpees" -> "burpee"
function singular(p) {
  if (p.length > 4 && /[nrldz]es$/.test(p)) return p.slice(0, -2);
  if (p.length > 3 && p.endsWith("s")) return p.slice(0, -1);
  return p;
}

// Preparamos el catálogo una sola vez
const catalogo = Object.values(ejercicios)
  .filter((e) => e.nombre)
  .map((e) => ({ ejercicio: e, palabras: palabras(e.nombre) }));

export const buscarEjercicio = (nombre) => {
  if (!nombre || !nombre.trim()) return null;
  const buscadas = palabras(nombre);
  if (buscadas.length === 0) return null;

  let mejor = null;
  let mejorPuntos = 0;

  for (const item of catalogo) {
    const coinciden = buscadas.filter((p) => item.palabras.includes(p));
    if (coinciden.length === 0) continue;
    // Más palabras en común = mejor, y las palabras largas cuentan más porque dicen más
    // ("escapular" dice más que "rotacion"). Restamos un poco por cada palabra de más del catálogo,
    // así "sentadilla" elige "Sentadilla con barra" antes que "Sentadilla con talones elevados".
    const sobran = item.palabras.length - coinciden.length;
    let puntos = coinciden.reduce((total, p) => total + 10 + p.length, 0) - sobran;
    // Preferimos ejercicios con imagen y que no sean de calentamiento
    if (item.ejercicio.imagen || item.ejercicio.video) puntos += 1;
    if (item.ejercicio.tipo === "Calentamiento" || item.ejercicio.tipo === "Vuelta a la calma") puntos -= 2;
    if (puntos > mejorPuntos) {
      mejor = item.ejercicio;
      mejorPuntos = puntos;
    }
  }

  // Si no es exactamente el mismo ejercicio, quien lo usa lo sabe con coincideEntero()
  // y puede buscar uno más exacto en wger.
  return mejor;
};

// ¿Están todas las palabras buscadas en el nombre? ("sentadilla frontal" no está entera en "Sentadilla con barra")
// Puntos de parecido entre lo buscado y un nombre: palabras en común (las largas cuentan más)
// menos un poco por cada palabra de más que tenga el nombre
export const puntosParecido = (buscado, nombre) => {
  const buscadas = Array.isArray(buscado) ? buscado : palabras(buscado);
  const suyas = palabras(nombre);
  const coinciden = buscadas.filter((p) => suyas.includes(p));
  if (coinciden.length === 0) return 0;
  return coinciden.reduce((total, p) => total + 10 + p.length, 0) - (suyas.length - coinciden.length);
};

export const coincideEntero = (buscado, nombre) => {
  const suyas = palabras(nombre);
  return palabras(buscado).every((p) => suyas.includes(p));
};
