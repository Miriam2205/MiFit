import { ej } from "./ejercicios.js";

// RUTINAS DE CUERPO COMPLETO EN CASA (sin material o con una silla) POR NIVEL
export const rutinasFullbodyCasa = {
  facil: {
    nivel: "Fácil",
    resumen: "Todo el cuerpo en casa con ejercicios suaves y sin material.",
    material: "Esterilla",
    duracion: "~25 min",
    ejercicios: [
      ej("rotColumna", { series: 1, repeticiones: 10, descanso: "1 min" }),
      ej("sentadillaDesplazada", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("flexionesRodilla", { series: 3, repeticiones: 10, descanso: "1 min" }),
      ej("puenteGluteo", { series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("plancha", { series: 3, repeticiones: "20 s", descanso: "1 min" }),
      ej("saltoTijera", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Más intensidad con tu propio peso y una silla.",
    material: "Esterilla y silla",
    duracion: "~35 min",
    ejercicios: [
      ej("rotColumna", { series: 1, repeticiones: 10, descanso: "1 min" }),
      ej("flexiones", { series: 4, repeticiones: 12, descanso: "1 min" }),
      ej("bulgara", { series: 3, repeticiones: "10 por pierna", descanso: "1 min" }),
      ej("sentadillaSalto", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("puenteGluteo", { series: 3, repeticiones: 15, descanso: "45 s" }),
      ej("planchaDesplazamiento", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
      ej("mountainClimbers", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Ejercicios avanzados con tu peso para entrenar fuerte en casa.",
    material: "Esterilla y silla",
    duracion: "~40 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "1 min" }),
      ej("flexionesDiamante", { series: 4, repeticiones: 12, descanso: "1 min" }),
      ej("pistol", { series: 4, repeticiones: "6 por pierna", descanso: "1 min 30 s" }),
      ej("flexionesPike", { series: 4, repeticiones: 10, descanso: "1 min" }),
      ej("sentadillaSalto", { series: 4, repeticiones: 15, descanso: "1 min" }),
      ej("burpees", { series: 4, repeticiones: 12, descanso: "1 min" }),
      ej("hollow", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
    ],
  },
};
