import { ej } from "./ejercicios.js";

// TREN SUPERIOR · TORSO COMPLETO (empuje + tirón en la misma sesión) POR NIVEL
export const rutinasTorso = {
  facil: {
    nivel: "Fácil",
    resumen: "Empuje y tirón alternados con mancuernas y máquinas.",
    material: "Mancuernas, banco y polea",
    duracion: "~40 min",
    ejercicios: [
      ej("rotHombroGoma", { series: 1, repeticiones: 12, descanso: "30 s" }),
      ej("pressMancuernas", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("jalon", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("pressMilitar", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("remoMancuerna", { series: 3, repeticiones: "12 por brazo", descanso: "1 min" }),
      ej("curlBiceps", { series: 2, repeticiones: 12, descanso: "1 min" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Los básicos con barra para pecho, espalda y hombro.",
    material: "Barra, banco, paralelas y polea",
    duracion: "~55 min",
    ejercicios: [
      ej("rotHombroMancuerna", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("pressBanca", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("remoBarra", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("dominadas", { series: 3, repeticiones: "6-8", descanso: "2 min" }),
      ej("pressMilitar", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("fondos", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("facePull", { series: 3, repeticiones: 15, descanso: "1 min" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Fuerza pesada en los básicos y superseries de hombro.",
    material: "Barra, banco, paralelas, polea y lastre",
    duracion: "~70 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 1, repeticiones: 12, descanso: "30 s" }),
      ej("pressBanca", { series: 5, repeticiones: 5, descanso: "3 min" }),
      ej("dominadas", { nombre: "Dominadas con lastre", video: "", imagen: "/dominadaslastre.jpg", series: 5, repeticiones: 5, descanso: "3 min" }),
      ej("pressInclinado", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("remoBarra", { series: 4, repeticiones: 6, descanso: "2 min" }),
      ej("fondos", { nombre: "Fondos con lastre", video: "", imagen: "/fondos-lastre.gif", series: 3, repeticiones: 8, descanso: "2 min" }),
      ej("facePull", { nombre: "Face pull + elevaciones laterales (superserie)", video2: "https://videos.pexels.com/video-files/32239227/13749240_640_360_24fps.mp4", series: 3, repeticiones: "15 + 15", descanso: "1 min" }),
    ],
  },
};
