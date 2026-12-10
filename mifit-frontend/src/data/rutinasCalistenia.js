import { ej } from "./ejercicios.js";

// RUTINAS DE CALISTENIA POR NIVEL (organizadas por días)
// Hay dos enfoques: TORSO (empuje, tirón, skills y core) y PIERNA.
// Cada día sale como una pestaña en la página de la rutina.

// CALISTENIA: TORSO
export const rutinasCalisteniaTorso = {
  facil: {
    nivel: "Fácil",
    imagenNivel: "/calisteniaprincipiante.jpg",
    resumen: "Plan de 2 días para aprender los básicos de empuje y tirón.",
    material: "Barra, banco, paralelas y goma",
    duracion: "~45 min por día",
    dias: [
      {
        nombre: "Día 1: Empuje + Core",
        ejercicios: [
          ej("fondosBanco", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("flexiones", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("fondos", { series: 3, repeticiones: "15 con goma", descanso: "1 min 30 s" }),
          ej("plancha", { series: 3, repeticiones: "20 s", descanso: "1 min 30 s" }),
        ],
      },
      {
        nombre: "Día 2: Tirón",
        ejercicios: [
          ej("retraccionEscapular", { series: 4, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("dominadasPronas", { series: 1, repeticiones: 20, descanso: "1 min 30 s" }),
          ej("dominadaNegativa", { imagen: "/Dominadas.gif", series: 3, repeticiones: "8–10", descanso: "1 min 30 s" }),
          ej("dominadaGoma", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("australian", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
        ],
      },
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    imagenNivel: "/pino.jpg",
    resumen: "Plan de 3 días con empuje, tirón y habilidades.",
    material: "Barra, paralelas, banco y cajón",
    duracion: "~55 min por día",
    dias: [
      {
        nombre: "Día 1: Empuje",
        ejercicios: [
          ej("pino", { series: 3, repeticiones: "Máximo tiempo", descanso: "1 min 30 s" }),
          ej("flexionesDeclinadas", { series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("fondos", { series: 3, repeticiones: 13, descanso: "1 min 30 s" }),
          ej("flexionesPike", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("fondosBanco", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
        ],
      },
      {
        nombre: "Día 2: Tirón",
        ejercicios: [
          ej("dominadas", { series: 3, repeticiones: 13, descanso: "2 min" }),
          ej("dominadaExplosiva", { series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("australian", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("dominadasPronas", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("elevBarra", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
        ],
      },
      {
        nombre: "Día 3: Skills",
        ejercicios: [
          ej("pino", { series: 2, repeticiones: "Máximo tiempo", descanso: "1 min 30 s" }),
          ej("fondos", { series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("planchaLean", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("rana", { series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("flexionesDiamante", { series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("flexionesPike", { nombre: "Flexiones pike con cajón", series: 3, repeticiones: 15, descanso: "1 min 30 s" }),
        ],
      },
    ],
  },
  dificil: {
    nivel: "Difícil",
    imagenNivel: "/calistenia.jpg",
    resumen: "Plan de 2 días con habilidades avanzadas y fuerza máxima.",
    material: "Barra, paralelas, banco y lastre",
    duracion: "~60 min por día",
    dias: [
      {
        nombre: "Día 1: Empuje + Skills",
        ejercicios: [
          ej("pinoParalelas", { series: 4, repeticiones: "Máximo tiempo", descanso: "2 min" }),
          ej("flexionesUnaMano", { series: 3, repeticiones: "5 por brazo", descanso: "2 min" }),
          ej("planchaLean", { series: 4, repeticiones: "20 s", descanso: "1 min 30 s" }),
          ej("fondos", { video: "", imagen: "/fondos-lastre.gif", series: 4, repeticiones: "8 con lastre", descanso: "2 min" }),
          ej("flexionesExplosivas", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
        ],
      },
      {
        nombre: "Día 2: Tirón + Core",
        ejercicios: [
          ej("dominadas", { video: "", imagen: "/dominadaslastre.jpg", series: 5, repeticiones: "5 con lastre", descanso: "2 min 30 s" }),
          ej("dominadaExplosiva", { series: 4, repeticiones: 6, descanso: "2 min" }),
          ej("elevBarra", { series: 4, repeticiones: 10, descanso: "1 min 30 s" }),
          ej("lsit", { series: 4, repeticiones: "15 s", descanso: "1 min 30 s" }),
          ej("dragonFlag", { series: 3, repeticiones: 6, descanso: "2 min" }),
        ],
      },
    ],
  },
};

// CALISTENIA: PIERNA
export const rutinasCalisteniaPierna = {
  facil: {
    nivel: "Fácil",
    imagenNivel: "/sentadilladesplazado.gif",
    resumen: "Plan de 2 días de pierna con tu propio peso.",
    material: "Sin material (un banco ayuda)",
    duracion: "~40 min por día",
    dias: [
      {
        nombre: "Día 1: Cuádriceps",
        ejercicios: [
          ej("sentadillaDesplazada", { series: 2, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("sentadillaSalto", { series: 3, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("bulgara", { series: 3, repeticiones: "10 por pierna", descanso: "1 min 30 s" }),
          ej("pantorrillas", { series: 3, repeticiones: 15, descanso: "1 min" }),
        ],
      },
      {
        nombre: "Día 2: Glúteo + Core",
        ejercicios: [
          ej("puenteGluteo", { tipo: "Principal", series: 3, repeticiones: 15, descanso: "1 min" }),
          ej("zancadas", { series: 3, repeticiones: "10 por pierna", descanso: "1 min 30 s" }),
          ej("curlNordico", { series: 2, repeticiones: "5 solo bajando", descanso: "2 min" }),
          ej("planchaDesplazamiento", { series: 3, repeticiones: "20 s", descanso: "1 min" }),
          ej("plancha", { series: 3, repeticiones: "20 s", descanso: "1 min" }),
        ],
      },
    ],
  },
  intermedio: {
    nivel: "Intermedio",
    imagenNivel: "/pistolsquat.gif",
    resumen: "Plan de 2 días con pierna a una pierna y potencia.",
    material: "Banco o cajón",
    duracion: "~50 min por día",
    dias: [
      {
        nombre: "Día 1: Fuerza",
        ejercicios: [
          ej("pistol", { series: 3, repeticiones: "6 por pierna", descanso: "2 min" }),
          ej("bulgara", { series: 4, repeticiones: "12 por pierna", descanso: "1 min 30 s" }),
          ej("sentadillaSalto", { series: 4, repeticiones: 15, descanso: "1 min 30 s" }),
          ej("pantorrillas", { series: 3, repeticiones: 20, descanso: "1 min" }),
        ],
      },
      {
        nombre: "Día 2: Posterior + Core",
        ejercicios: [
          ej("curlNordico", { series: 3, repeticiones: 6, descanso: "2 min" }),
          ej("puenteUnaPierna", { series: 3, repeticiones: "12 por pierna", descanso: "1 min" }),
          ej("stepUp", { series: 3, repeticiones: "12 por pierna", descanso: "1 min 30 s" }),
          ej("sissySquat", { series: 3, repeticiones: 10, descanso: "1 min 30 s" }),
          ej("hollow", { series: 3, repeticiones: "20 s", descanso: "1 min" }),
        ],
      },
    ],
  },
  dificil: {
    nivel: "Difícil",
    imagenNivel: "/sissysquat.gif",
    resumen: "Plan de 2 días de fuerza máxima y pliometría.",
    material: "Cajón y banco",
    duracion: "~55 min por día",
    dias: [
      {
        nombre: "Día 1: Fuerza",
        ejercicios: [
          ej("pistol", { series: 4, repeticiones: "8 por pierna", descanso: "2 min" }),
          ej("sissySquat", { series: 4, repeticiones: 12, descanso: "1 min 30 s" }),
          ej("bulgara", { series: 3, repeticiones: "12 con salto", descanso: "1 min 30 s" }),
          ej("pantorrillas", { series: 4, repeticiones: "20 a una pierna", descanso: "1 min" }),
        ],
      },
      {
        nombre: "Día 2: Potencia + Posterior",
        ejercicios: [
          ej("curlNordico", { series: 4, repeticiones: 6, descanso: "2 min" }),
          ej("saltoCajon", { series: 4, repeticiones: 8, descanso: "1 min 30 s" }),
          ej("patinador", { series: 3, repeticiones: "12 por lado", descanso: "1 min" }),
          ej("hollow", { series: 3, repeticiones: "30 s", descanso: "1 min" }),
        ],
      },
    ],
  },
};
