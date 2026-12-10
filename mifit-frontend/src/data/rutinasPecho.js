import { ej } from "./ejercicios.js";

// TREN SUPERIOR · PECHO, HOMBRO Y TRÍCEPS (todo el empuje) POR NIVEL
export const rutinasPecho = {
  facil: {
    nivel: "Fácil",
    resumen: "Empuje sencillo con tu peso, mancuernas ligeras y polea.",
    material: "Banco, mancuernas y polea",
    duracion: "~35 min",
    ejercicios: [
      ej("rotHombroMancuerna", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("flexionesBanco", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("flexionesRodilla", { series: 3, repeticiones: 10, descanso: "1 min" }),
      ej("elevLaterales", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("fondosBanco", { series: 3, repeticiones: 10, descanso: "1 min" }),
      ej("extTriceps", { series: 3, repeticiones: 15, descanso: "1 min" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Pecho alto, hombro completo y tríceps con más volumen.",
    material: "Barra, banco, mancuernas y polea",
    duracion: "~50 min",
    ejercicios: [
      ej("rotHombroMancuerna", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("pressInclinado", { series: 4, repeticiones: 10, descanso: "2 min" }),
      ej("aperturas", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("pressArnold", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("elevLaterales", { series: 4, repeticiones: 12, descanso: "1 min" }),
      ej("pajaros", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("extTriceps", { series: 3, repeticiones: 12, descanso: "1 min" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Press pesado y técnicas de intensidad para pecho, hombro y tríceps.",
    material: "Barra, banco, mancuernas y polea",
    duracion: "~65 min",
    ejercicios: [
      ej("rotHombroMancuerna", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("pressBanca", { series: 4, repeticiones: 6, descanso: "2 min 30 s" }),
      ej("pressInclinado", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("pressMilitar", { nombre: "Press militar sentado", series: 4, repeticiones: 6, descanso: "2 min" }),
      ej("aperturas", { nombre: "Aperturas con pausa abajo", series: 3, repeticiones: "12 (1 s abajo)", descanso: "1 min 30 s" }),
      ej("pajaros", { series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("flexionesDiamante", { series: 3, repeticiones: "Máximas", descanso: "1 min 30 s" }),
      ej("extTriceps", { nombre: "Extensión de tríceps con dropset", series: 3, repeticiones: "12 + 10 + 8", descanso: "1 min 30 s" }),
    ],
  },
};
