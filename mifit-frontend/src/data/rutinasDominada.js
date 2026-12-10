import { ej } from "./ejercicios.js";

// RUTINAS PARA LA DOMINADA POR NIVEL
export const rutinasDominada = {
  facil: {
    nivel: "Fácil",
    imagenNivel: "/dominadagoma.jpg",
    resumen: "Progresiones sencillas para conseguir tu primera dominada.",
    material: "Barra, goma, banco y mancuerna",
    duracion: "~35 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 1, repeticiones: 20, descanso: "1 min 30 s" }),
      ej("rotHombroMancuerna", { series: 1, repeticiones: 20, descanso: "1 min 30 s" }),
      ej("dominadaNegativa", { series: 3, repeticiones: 8, descanso: "1 min 30 s" }),
      ej("dominadaGoma", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("remoBarra", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
      ej("estiramientoEspalda", { series: 3, repeticiones: "15 s", descanso: "30 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    imagenNivel: "/dominada.png",
    resumen: "Ya haces alguna dominada: series cortas y frecuentes para sumar repeticiones.",
    material: "Barra, goma fina y mancuernas",
    duracion: "~40 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 2, repeticiones: 12, descanso: "1 min" }),
      ej("dominadas", { nombre: "Dominadas en series cortas", series: 6, repeticiones: 3, descanso: "1 min 30 s" }),
      ej("dominadaNegativa", { series: 3, repeticiones: "5 (bajada de 5 s)", descanso: "1 min 30 s" }),
      ej("dominadaGoma", { nombre: "Dominadas con goma fina", series: 3, repeticiones: 8, descanso: "1 min 30 s" }),
      ej("curlBiceps", { series: 2, repeticiones: 12, descanso: "1 min" }),
      ej("estiramientoEspalda", { series: 2, repeticiones: "30 s", descanso: "—" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Dominadas con lastre y negativas pesadas para ganar fuerza máxima.",
    material: "Barra, lastre y barra baja",
    duracion: "~45 min",
    ejercicios: [
      ej("retraccionEscapular", { series: 2, repeticiones: 12, descanso: "1 min" }),
      ej("dominadas", { nombre: "Dominadas con lastre", video: "", imagen: "/dominadaslastre.jpg", series: 5, repeticiones: 3, descanso: "3 min" }),
      ej("dominadasPronas", { series: 4, repeticiones: 8, descanso: "2 min" }),
      ej("dominadaNegativa", { nombre: "Negativas con lastre", series: 3, repeticiones: "4 (bajada de 5 s)", descanso: "2 min" }),
      ej("australian", { nombre: "Remo australiano con pies elevados", series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("curlBiceps", { series: 3, repeticiones: 8, descanso: "1 min 30 s" }),
      ej("estiramientoEspalda", { series: 2, repeticiones: "30 s", descanso: "—" }),
    ],
  },
};
