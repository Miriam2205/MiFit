// GRUPOS MUSCULARES Y QUÉ IMAGEN ENSEÑAR EN CADA EJERCICIO QUE APUNTA LA GENTE
// En "Añadir entrenamiento" cada ejercicio puede llevar un grupo muscular y una imagen propia.
// Para decidir qué imagen se ve, seguimos este orden:
//   1. La imagen que ha subido la persona (si ha subido una).
//   2. La imagen del ejercicio del catálogo con el nombre más parecido (src/data/ejercicios.js).
//   3. La imagen del ejercicio más parecido de wger.de, una biblioteca libre de ejercicios
//      (src/data/buscarEnWger.js).
//   4. La foto del grupo muscular que ha elegido (las de abajo, todas de /public).
//   5. Si no hay nada de lo anterior, un hueco que dice "Sin imagen".
// Para cambiar la foto de un grupo, cambia aquí la ruta.
import { buscarEjercicio, coincideEntero } from "./buscarEjercicio.js";

export const gruposMusculares = {
  pecho: { nombre: "Pecho", foto: "/foto-pecho-intermedio.jpg" },
  espalda: { nombre: "Espalda", foto: "/foto-espalda-intermedio.jpg" },
  hombro: { nombre: "Hombro", foto: "/foto-pecho-facil.jpg" },
  brazos: { nombre: "Brazos", foto: "/foto-69.jpg" },
  pierna: { nombre: "Pierna", foto: "/foto-58.jpg" },
  gluteo: { nombre: "Glúteo", foto: "/foto-57.jpg" },
  abdominales: { nombre: "Abdominales", foto: "/foto-53.jpg" },
  cardio: { nombre: "Cardio", foto: "/rocycle.jpg" },
  completo: { nombre: "Cuerpo completo", foto: "/foto-fullbody-facil.jpg" },
};

// Devuelve { imagen, video, catalogo, origen } para un ejercicio apuntado por alguien.
// "catalogo" es el ejercicio parecido del catálogo (para enseñar su descripción y pasos), o null.
// "origen" dice de dónde sale la imagen: "propia", "catalogo", "grupo" o "ninguna".
// (La búsqueda en la biblioteca libre wger va aparte, en src/hooks/useMediaEjercicio.js,
//  porque tarda un poco: se usa cuando el origen es "grupo" o "ninguna".)
export const mediaDeEjercicio = (ejercicio) => {
  const catalogo = buscarEjercicio(ejercicio.nombre);
  if (ejercicio.imagen) return { imagen: ejercicio.imagen, video: "", catalogo, origen: "propia" };
  if (catalogo && (catalogo.imagen || catalogo.video)) {
    // "parcial": se parece, pero no es exactamente ese ejercicio (puede que wger tenga uno más exacto)
    const parcial = !coincideEntero(ejercicio.nombre, catalogo.nombre);
    return { imagen: catalogo.imagen, video: catalogo.video, catalogo, origen: "catalogo", parcial };
  }
  const grupo = gruposMusculares[ejercicio.grupo];
  if (grupo) return { imagen: grupo.foto, video: "", catalogo, origen: "grupo" };
  return { imagen: "", video: "", catalogo, origen: "ninguna" };
};

// Reduce una foto subida (para que no pese mucho al guardarla) y la devuelve como texto (data URL)
export const prepararFotoSubida = (archivo, ladoMaximo = 900) =>
  new Promise((resolve, reject) => {
    if (!archivo || !archivo.type.startsWith("image/")) {
      reject(new Error("El archivo no es una imagen"));
      return;
    }
    const lector = new FileReader();
    lector.onerror = () => reject(new Error("No se ha podido leer la imagen"));
    lector.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("No se ha podido abrir la imagen"));
      img.onload = () => {
        const escala = Math.min(1, ladoMaximo / Math.max(img.width, img.height));
        const lienzo = document.createElement("canvas");
        lienzo.width = Math.round(img.width * escala);
        lienzo.height = Math.round(img.height * escala);
        lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
        resolve(lienzo.toDataURL("image/jpeg", 0.8));
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
