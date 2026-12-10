// BUSCAR LA IMAGEN DE UN EJERCICIO EN WGER
// wger.de es una biblioteca libre de ejercicios con imágenes (licencias Creative Commons).
// Si alguien apunta un ejercicio que no está en nuestras rutinas, buscamos aquí el más parecido.
// Busca en español y en inglés. Guardamos cada respuesta en el navegador para no repetir búsquedas.
// Las imágenes de wger piden citar la fuente: por eso devolvemos también el autor y la licencia.
import { palabras, coincideEntero, puntosParecido } from "./buscarEjercicio.js";

const API = "https://wger.de/api/v2/exerciseinfo/";
const ESPANOL = 4;
const INGLES = 2;
const LICENCIAS = {
  1: "CC BY-SA 3.0",
  2: "CC BY-SA 4.0",
  3: "CC0",
  4: "CC BY 4.0",
};

const enMemoria = new Map();

const clave = (nombre) => `wger2:${palabras(nombre).join(" ")}`;

const buscarAhora = async (nombre) => {
  const buscadas = palabras(nombre);
  if (buscadas.length === 0) return null;

  // 1º buscamos la frase entera. Si no sale nada con imagen, buscamos cada palabra por separado
  // ("rotacion escapular" -> "escapular" y "rotacion") y nos quedamos con el más parecido.
  const pedir = async (texto) => {
    const respuesta = await fetch(`${API}?name__search=${encodeURIComponent(texto)}&limit=40`);
    if (!respuesta.ok) return [];
    const datos = await respuesta.json();
    return (datos.results || []).filter((e) => e.images && e.images.length > 0);
  };
  let resultados = await pedir(nombre.trim());
  if (resultados.length === 0 && buscadas.length > 1) {
    const sueltas = [...new Set(buscadas)].filter((p) => p.length >= 4);
    const listas = await Promise.all(sueltas.map(pedir));
    const vistos = new Set();
    resultados = listas.flat().filter((e) => (vistos.has(e.id) ? false : vistos.add(e.id)));
  }

  let mejor = null;
  let mejorPuntos = 0;
  for (const ejercicio of resultados) {
    if (!ejercicio.images || ejercicio.images.length === 0) continue;
    const nombres = (ejercicio.translations || [])
      .filter((t) => t.language === ESPANOL || t.language === INGLES)
      .map((t) => t.name);
    const puntos = Math.max(0, ...nombres.map((n) => puntosParecido(buscadas, n)));
    if (puntos > mejorPuntos) {
      mejor = ejercicio;
      mejorPuntos = puntos;
    }
  }
  if (!mejor) return null;

  const imagen = mejor.images.find((i) => i.is_main) || mejor.images[0];
  const traduccion =
    mejor.translations.find((t) => t.language === ESPANOL) ||
    mejor.translations.find((t) => t.language === INGLES) ||
    {};
  return {
    imagen: imagen.image,
    nombre: traduccion.name || "",
    autor: imagen.license_author || "",
    licencia: LICENCIAS[imagen.license] || "Creative Commons",
    enlace: `https://wger.de/es/exercise/${mejor.id}/view/`,
    puntos: mejorPuntos, // para compararlo con el ejercicio de nuestras rutinas
    // true si el nombre de wger tiene todas las palabras que se buscaron
    completo: mejor.translations
      .filter((t) => t.language === ESPANOL || t.language === INGLES)
      .some((t) => coincideEntero(nombre, t.name)),
  };
};

// Devuelve { imagen, nombre, autor, licencia, enlace } o null si no encuentra nada
export const buscarEnWger = async (nombre) => {
  if (!nombre || !nombre.trim()) return null;
  const k = clave(nombre);
  if (enMemoria.has(k)) return enMemoria.get(k);

  try {
    const guardado = window.localStorage.getItem(k);
    if (guardado) {
      const valor = JSON.parse(guardado);
      enMemoria.set(k, valor);
      return valor;
    }
  } catch {
    // si el navegador no deja leer, seguimos sin caché
  }

  const promesa = buscarAhora(nombre)
    .then((valor) => {
      try {
        window.localStorage.setItem(k, JSON.stringify(valor));
      } catch {
        // sin sitio en el navegador: no pasa nada
      }
      enMemoria.set(k, valor);
      return valor;
    })
    .catch(() => {
      enMemoria.delete(k); // sin internet o wger caído: lo intentamos otra vez más tarde
      return null;
    });
  enMemoria.set(k, promesa);
  return promesa;
};
