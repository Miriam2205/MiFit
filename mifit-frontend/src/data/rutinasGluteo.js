import { ej } from "./ejercicios.js";

// GLÚTEO Y FEMORAL POR NIVEL (se ve dentro de Pierna, enfoque "Glúteo y femoral")
// Inspirado en las rutinas de glúteo más populares en redes: hip thrust, peso muerto rumano,
// patadas y abducciones, subiendo la técnica en cada nivel.
export const rutinasGluteo = {
  facil: {
    nivel: "Fácil",
    resumen: "Activa y fortalece el glúteo con ejercicios básicos y seguros.",
    material: "Barra, mancuerna, banco y máquinas",
    duracion: "~40 min",
    ejercicios: [
      ej("puenteGluteo", { series: 2, repeticiones: 15, descanso: "30 s" }),
      ej("hipThrust", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("pesoMuertoGluteo", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
      ej("patadaGluteo", { series: 3, repeticiones: "15 por pierna", descanso: "45 s" }),
      ej("sentadillaSumo", { series: 3, repeticiones: 15, descanso: "1 min" }),
      ej("aducciones", { series: 2, repeticiones: 20, descanso: "45 s" }),
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    resumen: "Más peso, trabajo a una pierna y la patada en polea.",
    material: "Barra, banco, polea y máquinas",
    duracion: "~55 min",
    ejercicios: [
      ej("puenteGluteo", { series: 2, repeticiones: 15, descanso: "30 s" }),
      ej("hipThrust", { series: 4, repeticiones: 10, descanso: "2 min" }),
      ej("pesoMuertoGluteo", { series: 4, repeticiones: 10, descanso: "2 min" }),
      ej("bulgara", { series: 3, repeticiones: "10 por pierna", descanso: "1 min 30 s" }),
      ej("patadaPolea", { series: 3, repeticiones: "12 por pierna", descanso: "1 min" }),
      ej("extensionLumbar45", { series: 3, repeticiones: 12, descanso: "1 min" }),
      ej("abducciones", { series: 3, repeticiones: 20, descanso: "45 s" }),
    ],
  },
  dificil: {
    nivel: "Difícil",
    resumen: "Basada en rutinas de coaches de glúteo: carga pesada con pausa, trabajo a una pierna, excéntricos lentos y tensión constante.",
    material: "Barra, mancuernas, banco y polea",
    duracion: "~75 min",
    ejercicios: [
      ej("frogPump", { nombre: "Frog pumps con pesa", series: 2, repeticiones: 20, descanso: "30 s" }),
      ej("hipThrust", { nombre: "Hip thrust pesado con pausa y rest-pause", series: 4, repeticiones: "6 (2 s arriba) + 15 s de descanso + 3 más", descanso: "2 min 30 s", consejo: "Rest-pause: haz tus 6 repeticiones, suelta la barra 15 segundos sin levantarte y saca 3 más con el mismo peso." }),
      ej("hipThrustBStance", { series: 3, repeticiones: "10 por pierna", descanso: "1 min 30 s" }),
      ej("rdlUnaPierna", { series: 3, repeticiones: "8 por pierna", descanso: "1 min 30 s" }),
      ej("bulgara", { nombre: "Sentadilla búlgara con déficit y bajada lenta", series: 3, repeticiones: "8 por pierna (bajada de 3 s)", descanso: "2 min", consejo: "Déficit: pon el pie de delante encima de un disco o un escalón bajo para bajar más y estirar más el glúteo." }),
      ej("curlNordico", { series: 3, repeticiones: 5, descanso: "2 min" }),
      ej("pullThrough", { series: 3, repeticiones: "15 (1 s apretando arriba)", descanso: "1 min" }),
    ],
  },
};
