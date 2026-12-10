// Imagen de un ejercicio apuntado por alguien, con la búsqueda en wger incluida.
// Orden: foto propia -> nuestras rutinas -> wger -> foto del grupo muscular -> nada.
// Devuelve { imagen, video, catalogo, origen, credito }. "credito" solo existe si la imagen es de wger.
import { useEffect, useState } from "react";
import { mediaDeEjercicio } from "../data/gruposMusculares.js";
import { buscarEnWger } from "../data/buscarEnWger.js";
import { puntosParecido } from "../data/buscarEjercicio.js";

export const useMediaEjercicio = (ejercicio, espera = 0) => {
  const base = mediaDeEjercicio(ejercicio);
  // Buscamos en wger si no hay imagen buena, o si la de nuestras rutinas solo se parece a medias
  const hayQueBuscar = base.origen === "grupo" || base.origen === "ninguna" || Boolean(base.parcial);
  const nombre = ejercicio.nombre || "";
  const [deWger, setDeWger] = useState(null);

  useEffect(() => {
    setDeWger(null);
    if (!hayQueBuscar || !nombre.trim()) return undefined;
    let sigue = true;
    // "espera": mientras se escribe, esperamos un poco antes de buscar
    const temporizador = setTimeout(async () => {
      const encontrado = await buscarEnWger(nombre);
      if (sigue) setDeWger(encontrado);
    }, espera);
    return () => {
      sigue = false;
      clearTimeout(temporizador);
    };
  }, [nombre, hayQueBuscar, espera]);

  // Si nuestra rutina ya se parecía a medias, cambiamos a wger solo si allí está el ejercicio
  // exacto o uno que se parece más
  const usarWger =
    deWger &&
    (!base.parcial ||
      deWger.completo ||
      (deWger.puntos || 0) > puntosParecido(nombre, base.catalogo.nombre));
  if (hayQueBuscar && usarWger) {
    return {
      imagen: deWger.imagen,
      video: "",
      catalogo: base.catalogo,
      origen: "wger",
      credito: deWger,
    };
  }
  return { ...base, credito: null };
};
