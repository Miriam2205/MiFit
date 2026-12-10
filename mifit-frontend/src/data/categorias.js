// CLASIFICACIÓN DE TODAS LAS RUTINAS
// Todas siguen el mismo orden: CATEGORÍA -> ENFOQUE -> NIVEL (Fácil / Intermedio / Difícil).
// El desplegable del menú también se construye a partir de este archivo.
//
// Para añadir un enfoque nuevo: crea su archivo de rutinas (como rutinasPecho.js)
// y añádelo en "enfoques" de su categoría con { nombre, descripcion, niveles }.
// Opcional: "foto" en un enfoque es su foto en los listados (y en sus tarjetas de nivel si no hay otra),
// "fotosNivel" { facil, intermedio, dificil } pone una foto distinta en cada tarjeta de nivel,
// e "imagenNivel" en un nivel (dentro del archivo de rutinas) pone una foto solo a ese nivel.

import { rutinasAbdominales } from "./rutinasAbdominales.js";
import { enfoquesPierna } from "./rutinasPierna.js";
import { rutinasTorso } from "./rutinasTorso.js";
import { rutinasPecho } from "./rutinasPecho.js";
import { rutinasEspalda } from "./rutinasEspalda.js";
import { rutinasFullbody } from "./rutinasFullbody.js";
import { rutinasFullbodyCasa } from "./rutinasFullbodyCasa.js";
import { rutinasHiit } from "./rutinasHiit.js";
import { rutinasCalisteniaTorso, rutinasCalisteniaPierna } from "./rutinasCalistenia.js";
import { rutinasDominada } from "./rutinasDominada.js";

export const categorias = {
  abdominales: {
    titulo: "Abdominales",
    ruta: "/abdominales",
    foto: "/Abdominales.png",
    intro: "Core fuerte y estable. Elige tu nivel.",
    enfoques: {
      completo: {
        nombre: "Core completo",
        descripcion: "Abdomen, oblicuos y zona lumbar.",
        niveles: rutinasAbdominales,
      },
    },
  },

  pierna: {
    titulo: "Pierna y glúteo",
    ruta: "/pierna",
    foto: "/sentadilla.png",
    intro: "Elige en qué parte quieres centrarte y después tu nivel.",
    enfoques: enfoquesPierna, // completa, cuádriceps y femoral, glúteo y femoral
  },

  torso: {
    titulo: "Tren superior",
    ruta: "/torso",
    foto: "/torso.png",
    intro: "Elige en qué parte quieres centrarte y después tu nivel.",
    enfoques: {
      completo: {
        nombre: "Torso completo",
        descripcion: "Pecho, espalda y hombros en una sesión.",
        foto: "/foto-62.jpg",
        fotosNivel: {
          facil: "/foto-62.jpg",
          intermedio: "/foto-69.jpg",
          dificil: "/foto-72.jpg",
        },
        niveles: rutinasTorso,
      },
      pecho: {
        nombre: "Pecho, hombro y tríceps",
        descripcion: "Todos los músculos de empuje.",
        foto: "/foto-pecho-facil.jpg",
        fotosNivel: {
          facil: "/foto-pecho-facil.jpg",
          intermedio: "/foto-pecho-intermedio.jpg",
          dificil: "/foto-70.jpg",
        },
        niveles: rutinasPecho,
      },
      espalda: {
        nombre: "Espalda y bíceps",
        descripcion: "Todos los músculos de tirón.",
        foto: "/espalda-facil.jpg",
        fotosNivel: {
          facil: "/espalda-facil.jpg",
          intermedio: "/foto-espalda-intermedio.jpg",
          dificil: "/5.jpg",
        },
        niveles: rutinasEspalda,
      },
    },
  },

  fullbody: {
    titulo: "Cuerpo completo",
    ruta: "/fullbody",
    foto: "/flexionfullbody.jpg",
    intro: "Entrena todo el cuerpo en una sesión. Elige dónde y cómo, y después tu nivel.",
    enfoques: {
      gimnasio: {
        nombre: "Fullbody en el gimnasio",
        descripcion: "Los básicos con barra y máquinas.",
        foto: "/foto-fullbody-facil.jpg",
        fotosNivel: {
          facil: "/foto-fullbody-facil.jpg",
          intermedio: "/foto-67.jpg",
          dificil: "/foto-65.jpg",
        },
        niveles: rutinasFullbody,
      },
      casa: {
        nombre: "Fullbody en casa",
        descripcion: "Sin material, con tu propio peso.",
        foto: "/foto-71.jpg",
        fotosNivel: {
          facil: "/foto-71.jpg",
          intermedio: "/foto-fullbody-casa-intermedio.jpg",
          dificil: "/foto-fullbody-casa-dificil.jpg",
        },
        niveles: rutinasFullbodyCasa,
      },
      hiit: {
        nombre: "HIIT",
        descripcion: "Intervalos de alta intensidad para el cardio.",
        foto: "/foto-54.jpg",
        fotosNivel: {
          facil: "/foto-54.jpg",
          intermedio: "/rocycle.jpg",
          dificil: "/hiit-dificil.jpg",
        },
        niveles: rutinasHiit,
      },
    },
  },

  calistenia: {
    titulo: "Calistenia",
    ruta: "/calistenia/nivel",
    foto: "/pino.jpg",
    intro: "Entrena con tu propio peso. Elige tu objetivo y después tu nivel.",
    enfoques: {
      torso: {
        nombre: "Torso",
        descripcion: "Empuje, tirón, skills y core, organizado por días.",
        foto: "/foto-71.jpg",
        fotosNivel: {
          facil: "/foto-71.jpg",
          intermedio: "/foto-pecho-facil.jpg",
          dificil: "/5.jpg",
        },
        niveles: rutinasCalisteniaTorso,
      },
      pierna: {
        nombre: "Pierna",
        descripcion: "Pierna y glúteo con tu propio peso, organizado por días.",
        foto: "/foto-calistenia-pierna-facil.jpg",
        fotosNivel: {
          facil: "/foto-calistenia-pierna-facil.jpg",
          intermedio: "/foto-fullbody-casa-intermedio.jpg",
          dificil: "/foto-55.jpg",
        },
        niveles: rutinasCalisteniaPierna,
      },
      dominada: {
        nombre: "Dominada",
        descripcion: "De tu primera dominada a dominadas con lastre.",
        foto: "/foto-dominada-facil.jpg",
        fotosNivel: {
          facil: "/foto-dominada-facil.jpg",
          intermedio: "/foto-63.jpg",
          dificil: "/foto-dominada-dificil.jpg",
        },
        niveles: rutinasDominada,
      },
    },
  },
};
