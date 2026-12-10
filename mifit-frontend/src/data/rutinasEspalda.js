import { ej } from "./ejercicios.js";

// TREN SUPERIOR · ESPALDA Y BÍCEPS (todo el tirón) POR NIVEL
export const rutinasEspalda = {
  facil: {
    nivel: "Fácil",
    resumen: "Tirones guiados para aprender a activar la espalda.",
    material: "Máquinas, polea, barra baja y goma",
    duracion: "~40 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 1, repeticiones: 12, descanso: "30 s" }),
      ej("remoMaquina", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("australian", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("dominadaGoma", { series: 3, repeticiones: 6, descanso: "1 min 30 s" }),
      ej("remoGironda", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("bicepsMaquina", { series: 3, repeticiones: 12, descanso: "1 min" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Dominadas, remos a una mano y doble trabajo de bíceps.",
    material: "Barra, mancuernas y polea",
    duracion: "~55 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 1, repeticiones: 12, descanso: "30 s" }),
      ej("dominadasPronas", { series: 4, repeticiones: 6, descanso: "2 min" }),
      ej("remoMancuerna", { series: 4, repeticiones: "10 por brazo", descanso: "1 min 30 s" }),
      ej("jalon", { nombre: "Jalón al pecho agarre cerrado", series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("remoGironda", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
      ej("curlBiceps", { series: 3, repeticiones: 10, descanso: "1 min" }),
      ej("curlMartillo", { series: 3, repeticiones: 12, descanso: "1 min" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Dominadas con lastre, remos pesados y series al fallo.",
    material: "Barra, lastre y mancuernas",
    duracion: "~65 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("dominadasPronas", { nombre: "Dominadas pronas con lastre", series: 5, repeticiones: 5, descanso: "3 min" }),
      ej("remoBarra", { series: 5, repeticiones: 6, descanso: "2 min 30 s" }),
      ej("remoMancuerna", { nombre: "Remo con mancuerna pesado", series: 4, repeticiones: "8 por brazo", descanso: "1 min 30 s" }),
      ej("australian", { nombre: "Remo australiano con pies elevados", series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("dominadas", { nombre: "Dominadas al fallo", series: 2, repeticiones: "Máximas", descanso: "2 min" }),
      ej("curlBiceps", { series: 4, repeticiones: 8, descanso: "1 min 30 s" }),
      ej("estiramientoEspalda", { series: 2, repeticiones: "30 s", descanso: "—" }),
    ],
  },
};
