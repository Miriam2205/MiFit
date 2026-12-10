import { ej } from "./ejercicios.js";

// CUERPO COMPLETO · FULLBODY EN EL GIMNASIO POR NIVEL
export const rutinasFullbody = {
  facil: {
    nivel: "Fácil",
    resumen: "Un ejercicio por zona, con mancuernas y máquinas.",
    material: "Mancuernas y máquinas",
    duracion: "~40 min",
    ejercicios: [
      ej("rotColumna", { series: 1, repeticiones: 10, descanso: "30 s" }),
      ej("sentadillaGoblet", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("pressMancuernas", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("remoMaquina", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("pressMilitar", { series: 2, repeticiones: 12, descanso: "1 min" }),
      ej("curlFemoralTumbado", { series: 2, repeticiones: 12, descanso: "1 min" }),
      ej("plancha", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Los grandes básicos con barra para todo el cuerpo.",
    material: "Barra, banco y mancuernas",
    duracion: "~55 min",
    ejercicios: [
      ej("rotColumna", { series: 1, repeticiones: 10, descanso: "30 s" }),
      ej("sentadillaBarra", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("pressBanca", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("remoBarra", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("pesoMuertoGluteo", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("pressArnold", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("planchaDesplazamiento", { series: 3, repeticiones: "30 s", descanso: "45 s" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Fuerza máxima en los básicos y un final intenso.",
    material: "Barra, banco, barra de dominadas y lastre",
    duracion: "~75 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("sentadillaBarra", { series: 5, repeticiones: 5, descanso: "3 min" }),
      ej("pesoMuerto", { series: 5, repeticiones: 3, descanso: "3 min" }),
      ej("pressBanca", { series: 5, repeticiones: 5, descanso: "2 min 30 s" }),
      ej("dominadas", { nombre: "Dominadas con lastre", video: "", imagen: "/dominadaslastre.jpg", series: 4, repeticiones: 5, descanso: "2 min 30 s" }),
      ej("zancadas", { nombre: "Zancadas con barra", series: 3, repeticiones: "8 por pierna", descanso: "1 min 30 s" }),
      ej("burpees", { nombre: "Burpees (finisher)", series: 3, repeticiones: 12, descanso: "1 min" }),
    ],
  },
};
