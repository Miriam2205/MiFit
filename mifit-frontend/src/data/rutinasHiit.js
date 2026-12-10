import { ej } from "./ejercicios.js";

// CUERPO COMPLETO · HIIT POR NIVEL
// Fácil: 20 s de trabajo / 40 s de descanso.
// Intermedio: 30 s / 30 s.
// Difícil: 40 s / 20 s (estilo Tabata largo).
export const rutinasHiit = {
  facil: {
    nivel: "Fácil",
    resumen: "Intervalos cortos con mucho descanso para empezar con el cardio.",
    material: "Sin material",
    duracion: "~20 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("saltoTijera", { series: 3, repeticiones: "20 s", descanso: "40 s" }),
      ej("rodillasAltas", { series: 3, repeticiones: "20 s", descanso: "40 s" }),
      ej("sentadillaSalto", { series: 3, repeticiones: "20 s", descanso: "40 s" }),
      ej("mountainClimbers", { series: 3, repeticiones: "20 s", descanso: "40 s" }),
      ej("burpees", { nombre: "Burpees sin flexión", series: 3, repeticiones: "20 s", descanso: "40 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Circuito 30/30: mismo tiempo de trabajo que de descanso.",
    material: "Sin material",
    duracion: "~25 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("rodillasAltas", { series: 4, repeticiones: "30 s", descanso: "30 s" }),
      ej("patinador", { series: 4, repeticiones: "30 s", descanso: "30 s" }),
      ej("burpees", { series: 4, repeticiones: "30 s", descanso: "30 s" }),
      ej("flexionesExplosivas", { series: 4, repeticiones: "20 s", descanso: "30 s" }),
      ej("mountainClimbers", { series: 4, repeticiones: "30 s", descanso: "30 s" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "40 s a tope y solo 20 s de descanso. Solo para valientes.",
    material: "Cajón",
    duracion: "~30 min",
    ejercicios: [
      ej("movTobillo", { series: 1, repeticiones: 15, descanso: "30 s" }),
      ej("saltoCajon", { series: 5, repeticiones: "40 s", descanso: "20 s" }),
      ej("burpees", { series: 5, repeticiones: "40 s", descanso: "20 s" }),
      ej("patinador", { series: 5, repeticiones: "40 s", descanso: "20 s" }),
      ej("flexionesExplosivas", { series: 5, repeticiones: "30 s", descanso: "20 s" }),
      ej("sentadillaSalto", { series: 5, repeticiones: "40 s", descanso: "20 s" }),
      ej("rodillasAltas", { nombre: "Sprint de rodillas al pecho", series: 5, repeticiones: "40 s", descanso: "20 s" }),
    ],
  },
};
