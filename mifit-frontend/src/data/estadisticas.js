// CUENTAS PARA EL PERFIL (cuadrante de días entrenados, entrenos por semana, racha...)
// Cada entrenamiento guardado en MongoDB lleva la fecha en la que se creó escondida en su _id
// (los 8 primeros caracteres son los segundos desde 1970). Si algún día el entrenamiento
// tiene un campo "fecha", se usa ese.

const DIA = 24 * 60 * 60 * 1000;

export const fechaDeEntrenamiento = (entrenamiento) => {
  if (entrenamiento.fecha) return new Date(entrenamiento.fecha);
  if (typeof entrenamiento._id === "string" && entrenamiento._id.length >= 8) {
    const segundos = parseInt(entrenamiento._id.slice(0, 8), 16);
    if (!Number.isNaN(segundos)) return new Date(segundos * 1000);
  }
  return null;
};

// "2026-12-09" (en hora local)
export const claveDia = (fecha) => {
  const a = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${a}-${m}-${d}`;
};

// Lunes de la semana de esa fecha, a las 00:00
export const lunesDe = (fecha) => {
  const f = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
  const dia = (f.getDay() + 6) % 7; // lunes = 0 ... domingo = 6
  f.setDate(f.getDate() - dia);
  return f;
};

const sumarDias = (fecha, dias) => {
  const f = new Date(fecha);
  f.setDate(f.getDate() + dias);
  return f;
};

// Cuántos entrenos hay cada día: { "2026-12-09": 2, ... }
export const entrenosPorDia = (entrenamientos) => {
  const cuenta = {};
  for (const e of entrenamientos) {
    const fecha = fechaDeEntrenamiento(e);
    if (!fecha) continue;
    const k = claveDia(fecha);
    cuenta[k] = (cuenta[k] || 0) + 1;
  }
  return cuenta;
};

// Columnas del cuadrante: "semanas" semanas hasta hoy, cada una con sus 7 días (lunes a domingo)
export const semanasCuadrante = (porDia, semanas, hoy = new Date()) => {
  const primerLunes = sumarDias(lunesDe(hoy), -7 * (semanas - 1));
  const columnas = [];
  for (let s = 0; s < semanas; s++) {
    const dias = [];
    for (let d = 0; d < 7; d++) {
      const fecha = sumarDias(primerLunes, s * 7 + d);
      const futuro = fecha > hoy;
      dias.push({ fecha, cuenta: futuro ? null : porDia[claveDia(fecha)] || 0 });
    }
    columnas.push(dias);
  }
  return columnas;
};

// Entrenos por semana en las últimas "semanas" semanas: [{ lunes, cuenta }, ...]
export const entrenosPorSemana = (porDia, semanas, hoy = new Date()) =>
  semanasCuadrante(porDia, semanas, hoy).map((dias) => ({
    lunes: dias[0].fecha,
    cuenta: dias.reduce((total, d) => total + (d.cuenta || 0), 0),
  }));

// Semanas seguidas con al menos un entreno (si esta semana aún no hay, cuenta desde la anterior)
export const rachaSemanas = (porDia, hoy = new Date()) => {
  const semanas = entrenosPorSemana(porDia, 104, hoy).reverse();
  let i = semanas[0] && semanas[0].cuenta === 0 ? 1 : 0;
  let racha = 0;
  while (i < semanas.length && semanas[i].cuenta > 0) {
    racha++;
    i++;
  }
  return racha;
};

// Kilos movidos: series x repeticiones x kg de cada ejercicio
export const kilosMovidos = (entrenamientos) =>
  entrenamientos.reduce(
    (total, e) =>
      total +
      (e.ejercicios || []).reduce(
        (sub, ej) => sub + (Number(ej.series) || 0) * (Number(ej.repeticiones) || 0) * (Number(ej.kg) || 0),
        0
      ),
    0
  );

export const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export const fechaCorta = (fecha) => `${fecha.getDate()} ${MESES_CORTOS[fecha.getMonth()]}`;
