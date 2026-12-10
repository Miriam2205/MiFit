import { ej } from "./ejercicios.js";
import { rutinasGluteo } from "./rutinasGluteo.js";

// PIERNA: rutinas por ENFOQUE y, dentro de cada enfoque, por NIVEL.
// Cada enfoque trabaja sus músculos y cada nivel sube en dificultad:
//   Fácil: máquinas y ejercicios guiados, 3 series de 12-15.
//   Intermedio: peso libre, 3-4 series de 8-12.
//   Difícil: cargas pesadas (4-6 reps), técnicas avanzadas (pausas, excéntricos, unilaterales).

// ENFOQUE 1: PIERNA COMPLETA (cuádriceps, glúteo, femoral y gemelo en una sesión)
const piernaCompleta = {
  facil: {
    nivel: "Fácil",
    resumen: "Una pierna completa con ejercicios sencillos para aprender la técnica.",
    material: "Mancuerna y máquinas",
    duracion: "~40 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaGoblet", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("prensa", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("puenteGluteo", { tipo: "Principal", series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("curlFemoralTumbado", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("pantorrillas", { series: 3, repeticiones: 15, descanso: "45 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Los básicos con barra más zancadas para toda la pierna.",
    material: "Barra, mancuernas y máquinas",
    duracion: "~55 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaBarra", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("pesoMuerto", { series: 3, repeticiones: 8, descanso: "2 min" }),
      ej("zancadas", { series: 3, repeticiones: "10 por pierna", descanso: "1 min 30 s" }),
      ej("prensa", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("curlFemoral", { series: 3, repeticiones: "12 por pierna", descanso: "1 min" }),
      ej("pantorrillas", { series: 4, repeticiones: 15, descanso: "45 s" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Fuerza pesada, trabajo a una pierna y potencia al final.",
    material: "Barra, banco y escalón",
    duracion: "~70 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaBarra", { series: 5, repeticiones: 5, descanso: "3 min" }),
      ej("pesoMuerto", { series: 4, repeticiones: 5, descanso: "3 min" }),
      ej("bulgara", { series: 4, repeticiones: "8 por pierna", descanso: "1 min 30 s" }),
      ej("hipThrust", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("curlNordico", { series: 3, repeticiones: 6, descanso: "2 min" }),
      ej("sentadillaSalto", { series: 3, repeticiones: 8, descanso: "1 min 30 s" }),
      ej("pantorrillas", { series: 4, repeticiones: "15 a una pierna", descanso: "45 s" }),
    ],
  },
};

// ENFOQUE 2: CUÁDRICEPS Y FEMORAL (parte delantera y trasera del muslo)
const cuadricepsFemoral = {
  facil: {
    nivel: "Fácil",
    resumen: "Cuádriceps e isquios con máquinas, alternando delante y detrás.",
    material: "Máquinas y cajón",
    duracion: "~35 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("extCuadriceps", { series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("curlFemoralTumbado", { series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("sentadillaMP", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("curlFemoral", { series: 3, repeticiones: "12 por pierna", descanso: "1 min" }),
      ej("stepUp", { series: 2, repeticiones: "10 por pierna", descanso: "1 min" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Sentadillas que cargan el cuádriceps y bisagras para el femoral.",
    material: "Mancuerna, disco, barra y máquinas",
    duracion: "~50 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaTalones", { series: 4, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("hackSquat", { series: 4, repeticiones: 10, descanso: "2 min" }),
      ej("buenosDias", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("extCuadriceps", { nombre: "Extensión de cuádriceps con pausa", series: 3, repeticiones: "12 (2 s arriba)", descanso: "1 min" }),
      ej("curlFemoralTumbado", { series: 4, repeticiones: 10, descanso: "1 min" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Cargas altas, excéntricos y aislamiento extremo del muslo.",
    material: "Barra, máquinas y soporte",
    duracion: "~65 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaBarra", { nombre: "Sentadilla con pausa", series: 5, repeticiones: "4 (2 s abajo)", descanso: "3 min" }),
      ej("hackSquat", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("curlNordico", { series: 4, repeticiones: 5, descanso: "2 min" }),
      ej("sissySquat", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("curlFemoralTumbado", { nombre: "Curl femoral tumbado lento", series: 4, repeticiones: "8 (bajada de 4 s)", descanso: "1 min 30 s" }),
      ej("extCuadriceps", { nombre: "Extensión de cuádriceps con dropset", series: 3, repeticiones: "12 + 10 + 8", descanso: "1 min 30 s" }),
    ],
  },
};

// Todos los enfoques de Pierna (el primero es el que se ve al entrar)
export const enfoquesPierna = {
  completa: {
    nombre: "Pierna completa",
    descripcion: "Todo el tren inferior en una sesión.",
    foto: "/foto-55.jpg",
    fotosNivel: {
      facil: "/foto-55.jpg",
      intermedio: "/foto-58.jpg",
      dificil: "/foto-56.jpg",
    },
    niveles: piernaCompleta,
  },
  cuadriceps: {
    nombre: "Cuádriceps y femoral",
    descripcion: "Parte delantera y trasera del muslo.",
    foto: "/foto-61.jpg",
    fotosNivel: {
      facil: "/foto-61.jpg",
      intermedio: "/foto-64.jpg",
      dificil: "/foto-66.jpg",
    },
    niveles: cuadricepsFemoral,
  },
  gluteo: {
    nombre: "Glúteo y femoral",
    descripcion: "Glúteo fuerte y cadena posterior.",
    foto: "/foto-gluteo-facil.jpg", // foto de este enfoque en los listados
    fotosNivel: {
      facil: "/foto-gluteo-facil.jpg",
      intermedio: "/foto-57.jpg",
      dificil: "/foto-68.jpg",
    },
    niveles: rutinasGluteo,
  },
};
