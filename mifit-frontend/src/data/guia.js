// CONTENIDO DE LA GUÍA (páginas /guia y /guia/nombre-del-articulo)
// Aquí puedes cambiar, añadir o quitar artículos sin tocar las páginas.
// Cada artículo tiene:
//   id:        el nombre que sale en la dirección (/guia/proteinas). Sin espacios ni tildes.
//   categoria: "nutricion" o "deporte" (tiene que coincidir con una clave de "categoriasGuia")
//   tema:      etiqueta pequeña que sale encima del título
//   imagen:    foto de la tarjeta y de la portada. foto(número) usa una foto gratis de Pexels;
//              también puedes poner una tuya de la carpeta public, por ejemplo "/mi-foto.jpg"
//   titulo, resumen: lo que se ve en la tarjeta
//   texto:     párrafos del artículo (página completa)
//   puntos:    lista "Lo más importante"
//   clave:     (opcional) la idea más importante, sale destacada en verde
//   fuente:    de dónde sale la información (nombre y enlace)

// Foto gratuita de Pexels a partir de su número (está al final de la dirección de la foto en pexels.com)
const foto = (numero) =>
  `https://images.pexels.com/photos/${numero}/pexels-photo-${numero}.jpeg?auto=compress&cs=tinysrgb&w=1400`;

export const categoriasGuia = {
  todo: { nombre: "Todo", descripcion: "Todos los artículos" },
  nutricion: { nombre: "Nutrición", descripcion: "Come para sentirte y rendir mejor" },
  deporte: { nombre: "Deporte", descripcion: "Entrena con cabeza y sin lesiones" },
};

export const articulosGuia = [
  // ======================================================
  //                       NUTRICIÓN
  // ======================================================
  {
    id: "hambre-real-o-ganas-de-comer",
    categoria: "nutricion",
    tema: "Conoce tu cuerpo",
    imagen: foto(3764483),
    titulo: "Hambre real o ganas de comer",
    resumen:
      "Aprender a distinguir el hambre física del hambre emocional es el primer paso para darle a tu cuerpo lo que de verdad pide.",
    texto: [
      "Tu cuerpo te manda señales todo el día: hambre, saciedad, sed, cansancio. El problema es que, con las prisas, las pantallas y el estrés, muchas veces dejamos de escucharlas y comemos por costumbre, por aburrimiento o por ansiedad.",
      "Comer con atención (lo que en inglés llaman mindful eating) no es una dieta. Es simplemente prestar atención a lo que comes y a cómo te sientes antes, durante y después. Con el tiempo te ayuda a comer la cantidad que necesitas sin tener que contar nada.",
    ],
    puntos: [
      "El hambre física llega poco a poco, se nota en el estómago (vacío, ruidos) y se calma con casi cualquier comida.",
      "El hambre emocional aparece de golpe, pide algo muy concreto (dulce, salado) y suele venir con aburrimiento, estrés o tristeza.",
      "Antes de comer, pregúntate: del 1 al 10, ¿cuánta hambre tengo? Lo ideal es empezar a comer hacia el 3-4 y parar hacia el 6-7.",
      "Come despacio y sin pantallas: la señal de saciedad tarda unos 20 minutos en llegar al cerebro.",
      "Si notas que comes por emociones a menudo, no te castigues: busca otra forma de cuidarte (un paseo, llamar a alguien) y, si te preocupa, habla con un profesional.",
    ],
    clave: "Comer con atención no es una dieta: es aprender a escucharte.",
    fuente: { nombre: "Harvard T.H. Chan School of Public Health – Mindful eating", url: "https://nutritionsource.hsph.harvard.edu/mindful-eating/" },
  },
  {
    id: "senales-de-falta-de-energia",
    categoria: "nutricion",
    tema: "Conoce tu cuerpo",
    imagen: foto(6551142),
    titulo: "Señales de que te falta energía",
    resumen:
      "Cansancio constante, mal humor o entrenos flojos pueden ser tu cuerpo diciéndote que comes poco o mal repartido.",
    texto: [
      "Cuando empiezas a entrenar, tu cuerpo gasta más energía. Si sigues comiendo lo mismo, o incluso menos porque quieres perder peso rápido, puede quedarse corto de «gasolina».",
      "El Comité Olímpico Internacional llama a esto déficit relativo de energía. No solo afecta a deportistas de élite: cualquier persona que entrena mucho y come poco puede notarlo en su rendimiento, su humor y su salud.",
    ],
    puntos: [
      "Rendimiento que baja de forma continua, aunque descanses.",
      "Mucha hambre a todas horas o, al revés, nada de apetito.",
      "Te cuesta concentrarte, estás irritable o duermes peor.",
      "Agujetas que duran muchos días y enfermas con facilidad.",
      "En mujeres, cambios o pérdida de la regla son una señal de alarma: en ese caso consulta con tu médico.",
    ],
    clave: "Si entrenas más, normalmente necesitas comer más, no menos.",
    fuente: { nombre: "Comité Olímpico Internacional – Déficit relativo de energía (REDs), 2023", url: "https://bjsm.bmj.com/content/57/17/1073" },
  },
  {
    id: "hidratacion",
    categoria: "nutricion",
    tema: "Conoce tu cuerpo",
    imagen: foto(4127318),
    titulo: "Hidratación: cuánta agua necesitas",
    resumen:
      "No hay un número mágico, pero sí unas referencias y una forma muy fácil de comprobar si vas bien.",
    texto: [
      "Más de la mitad de tu cuerpo es agua. Perder solo un poco por el sudor ya puede hacer que te canses antes, te duela la cabeza o rindas menos en el entrenamiento.",
      "La buena noticia es que no hace falta obsesionarse con los litros: el agua también llega con la comida (fruta, verdura, sopas) y tu cuerpo te avisa con la sed y con el color de la orina.",
    ],
    puntos: [
      "La EFSA recomienda unos 2 litros de agua al día para mujeres y 2,5 litros para hombres, contando también el agua de los alimentos (alrededor de un 20 %).",
      "Si entrenas, hace calor o sudas mucho, necesitarás más.",
      "Truco sencillo: si tu orina es de color amarillo clarito, vas bien. Si es oscura, bebe más.",
      "Bebe antes, durante (a pequeños sorbos) y después de entrenar.",
      "En sesiones de más de una hora con mucho sudor, una bebida con sales minerales puede ayudar.",
    ],
    fuente: { nombre: "EFSA – Valores de referencia para el agua", url: "https://www.efsa.europa.eu/es/press/news/nda100326" },
  },
  {
    id: "proteinas",
    categoria: "nutricion",
    tema: "Nutrientes",
    imagen: foto(4911800),
    titulo: "Proteínas: los ladrillos del músculo",
    resumen:
      "Sirven para reparar y construir músculo después de entrenar, pero también para tu piel, pelo, defensas y hormonas.",
    texto: [
      "Cuando entrenas fuerza, se producen pequeñas roturas en las fibras del músculo. Las proteínas aportan los aminoácidos que tu cuerpo usa para repararlas y hacerlas más fuertes.",
      "No hace falta vivir a base de pechuga ni de batidos. Con comida normal y bien repartida a lo largo del día es fácil llegar a lo que necesitas.",
    ],
    puntos: [
      "Una persona sedentaria necesita unos 0,8 g por kilo de peso al día.",
      "Si entrenas fuerza con regularidad, lo habitual es entre 1,4 y 2 g por kilo al día (por ejemplo, 84-120 g si pesas 60 kg).",
      "Mejor repartida en 3-4 comidas, con unos 20-40 g en cada una.",
      "Fuentes animales: huevos, pollo, pescado, carne, lácteos y yogur griego.",
      "Fuentes vegetales: legumbres, tofu, tempeh, seitán, frutos secos y semillas. Combinarlas a lo largo del día te da todos los aminoácidos.",
    ],
    clave: "Los suplementos de proteína son cómodos, pero no imprescindibles si comes bien.",
    fuente: { nombre: "International Society of Sports Nutrition – Proteína y ejercicio", url: "https://pubmed.ncbi.nlm.nih.gov/28642676/" },
  },
  {
    id: "carbohidratos",
    categoria: "nutricion",
    tema: "Nutrientes",
    imagen: foto(4224269),
    titulo: "Carbohidratos: tu gasolina",
    resumen:
      "Son la fuente de energía favorita del músculo cuando entrenas fuerte. No son el enemigo: lo importante es elegir bien.",
    texto: [
      "Los carbohidratos se guardan en el músculo y en el hígado en forma de glucógeno, la reserva de energía que usas en los entrenamientos intensos. Si esa reserva está vacía, notarás que te faltan fuerzas.",
      "Hay carbohidratos de muchos tipos. Los que vienen de alimentos poco procesados te dan energía más estable y además aportan fibra, vitaminas y minerales.",
    ],
    puntos: [
      "Prioriza los integrales y poco procesados: avena, arroz, patata, pan integral, legumbres y fruta.",
      "Los azúcares rápidos (fruta, miel, una barrita) tienen su momento: justo antes o durante un entreno largo.",
      "Cuanto más entrenes, más carbohidratos necesitas. En días de descanso puedes bajar un poco la cantidad.",
      "La OMS recomienda que los azúcares libres (los añadidos, zumos, refrescos) sean menos del 10 % de lo que comes al día.",
    ],
    fuente: { nombre: "OMS – Alimentación sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
  },
  {
    id: "grasas",
    categoria: "nutricion",
    tema: "Nutrientes",
    imagen: foto(3850626),
    titulo: "Grasas: las buenas y las que no tanto",
    resumen:
      "Las grasas son necesarias para tus hormonas y para absorber algunas vitaminas. La clave está en cuáles eliges.",
    texto: [
      "Durante años se ha dicho que la grasa es mala, pero tu cuerpo la necesita: forma parte de tus células, ayuda a fabricar hormonas y permite absorber las vitaminas A, D, E y K.",
      "Lo importante es el tipo de grasa. Las de origen vegetal y las del pescado cuidan tu corazón; las de la bollería y los ultraprocesados, no tanto.",
    ],
    puntos: [
      "Grasas saludables (insaturadas): aceite de oliva virgen extra, aguacate, frutos secos, semillas y pescado azul.",
      "El omega-3 del pescado azul (salmón, sardinas, caballa) ayuda a tu corazón y a la recuperación.",
      "Limita las grasas saturadas (bollería, embutidos, fritos) y evita las grasas trans de los ultraprocesados.",
      "Según la OMS, las grasas no deberían superar el 30 % de la energía diaria.",
      "Antes de entrenar, mejor poca grasa: hace que la digestión sea más lenta.",
    ],
    fuente: { nombre: "OMS – Alimentación sana", url: "https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" },
  },
  {
    id: "fibra-vitaminas-y-minerales",
    categoria: "nutricion",
    tema: "Nutrientes",
    imagen: foto(5620875),
    titulo: "Fibra, vitaminas y minerales",
    resumen:
      "Se necesitan en poca cantidad, pero sin ellos nada funciona bien: digestión, defensas, huesos, energía…",
    texto: [
      "Los micronutrientes (vitaminas y minerales) no dan energía, pero son los que hacen que todo funcione: que el oxígeno llegue a tus músculos, que tus huesos estén fuertes o que te recuperes bien.",
      "La fibra, por su parte, cuida tu intestino, te sacia más y ayuda a controlar el azúcar en sangre. La mayoría de personas toma menos de la que necesita.",
    ],
    puntos: [
      "Fibra: la EFSA recomienda al menos 25 g al día. Está en verduras, fruta, legumbres, frutos secos y cereales integrales.",
      "La OMS aconseja al menos 400 g de frutas y verduras al día (unas 5 raciones).",
      "Hierro: carne, legumbres y verduras de hoja verde. Tómalo con vitamina C (naranja, pimiento) para absorberlo mejor.",
      "Calcio y vitamina D: lácteos, bebidas vegetales enriquecidas, sardinas y un poco de sol para tus huesos.",
      "Cuantos más colores tenga tu plato, más variedad de vitaminas estarás tomando.",
    ],
    fuente: { nombre: "EFSA – Valores de referencia de fibra", url: "https://www.efsa.europa.eu/es/press/news/nda100326" },
  },
  {
    id: "plato-equilibrado",
    categoria: "nutricion",
    tema: "Hábitos",
    imagen: foto(6546181),
    titulo: "Cómo montar un plato equilibrado",
    resumen:
      "Un método visual muy fácil para comer bien sin contar calorías ni pesar nada.",
    texto: [
      "El «plato saludable» de la Universidad de Harvard es una guía visual muy sencilla: miras tu plato y lo divides en partes. Así te aseguras de tener verdura, proteína y energía en cada comida.",
      "No es una regla estricta. Sirve como punto de partida y puedes adaptarlo a tus gustos, tu cultura y tu entrenamiento.",
    ],
    puntos: [
      "La mitad del plato: verduras y hortalizas (y algo de fruta).",
      "Un cuarto: proteína (huevo, pescado, pollo, legumbres, tofu…).",
      "Un cuarto: carbohidratos de calidad (arroz, pasta integral, patata, pan integral).",
      "Un chorrito de aceite de oliva y agua como bebida principal.",
      "Si entrenas mucho ese día, puedes aumentar la parte de carbohidratos.",
    ],
    fuente: { nombre: "Harvard – El plato para comer saludable", url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/translations/spanish/" },
  },
  {
    id: "que-comer-antes-de-entrenar",
    categoria: "nutricion",
    tema: "Antes y después",
    imagen: foto(6659687),
    titulo: "Qué comer antes de entrenar",
    resumen:
      "Llegar con energía, pero sin pesadez. Todo depende de cuánto tiempo falte para tu entreno.",
    texto: [
      "La comida de antes del entreno tiene un objetivo: que llegues con energía y sin sensación de pesadez. Por eso importa tanto qué comes como cuándo lo comes.",
      "Cuanto más cerca esté el entrenamiento, más ligera y sencilla debe ser la comida.",
    ],
    puntos: [
      "2-3 horas antes: una comida completa y fácil de digerir (por ejemplo, arroz con pollo y verdura, o un bocadillo integral con huevo).",
      "30-60 minutos antes: algo pequeño con carbohidratos, como un plátano, un yogur con avena o una tostada con miel.",
      "Evita mucha grasa, mucha fibra o platos muy copiosos justo antes: pueden sentarte mal.",
      "Bebe agua en las horas previas.",
      "Si entrenas a primera hora y en ayunas te encuentras bien, no pasa nada. Si te mareas o rindes poco, toma algo ligero antes.",
    ],
    clave: "Prueba en los entrenos qué te sienta bien a ti: cada estómago es distinto.",
    fuente: { nombre: "Better Health Channel (Gobierno de Victoria) – Deporte y alimentación", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/sporting-performance-and-food" },
  },
  {
    id: "que-comer-despues-de-entrenar",
    categoria: "nutricion",
    tema: "Antes y después",
    imagen: foto(8892364),
    titulo: "Qué comer después de entrenar",
    resumen:
      "Después del entreno tu cuerpo necesita reparar el músculo, recargar energía y recuperar líquidos.",
    texto: [
      "Después de entrenar tu cuerpo entra en «modo reparación». Darle proteína, carbohidratos y agua le ayuda a recuperarse antes y a aprovechar mejor el esfuerzo que has hecho.",
      "La famosa «ventana de 30 minutos» no es tan estricta como se pensaba: lo importante es comer bien en las horas siguientes y a lo largo del día.",
    ],
    puntos: [
      "Proteína: unos 20-40 g para ayudar a reparar el músculo (2-3 huevos, una lata de atún, un yogur griego grande, un vaso de leche…).",
      "Carbohidratos: para rellenar las reservas de energía (fruta, arroz, pan, pasta).",
      "Líquidos: agua y, si has sudado mucho, algo con sales.",
      "No hace falta correr: tu comida normal en las 1-2 horas siguientes es suficiente para la mayoría de personas.",
      "Ideas rápidas: yogur con fruta y avena, tostada con huevo, batido de leche y plátano, bocadillo de pavo.",
    ],
    fuente: { nombre: "International Society of Sports Nutrition – Proteína y ejercicio", url: "https://pubmed.ncbi.nlm.nih.gov/28642676/" },
  },
  {
    id: "mitos-de-nutricion",
    categoria: "nutricion",
    tema: "Hábitos",
    imagen: foto(5644870),
    titulo: "Mitos de nutrición que puedes olvidar",
    resumen:
      "Hay mucha información contradictoria. Estos son algunos mitos que la ciencia no respalda.",
    texto: [
      "En redes sociales circulan muchos consejos de alimentación que suenan convincentes pero no tienen base científica. Algunos solo te hacen perder dinero; otros pueden hacer que comas peor.",
      "Estos son algunos de los más repetidos y lo que dice realmente la evidencia.",
    ],
    puntos: [
      "«Los carbohidratos por la noche engordan»: lo que cuenta es el total del día, no la hora.",
      "«Hay que comer cada 3 horas para activar el metabolismo»: comer 3 o 5 veces depende de lo que te venga mejor.",
      "«Los productos detox limpian el cuerpo»: de eso ya se encargan tu hígado y tus riñones.",
      "«Para marcar abdominales hay que hacer muchos abdominales»: no se puede quemar grasa de una zona concreta.",
      "«Sudar más significa quemar más grasa»: sudar solo es tu forma de refrigerarte.",
    ],
    fuente: { nombre: "Fundación Española de la Nutrición (FEN)", url: "https://www.fen.org.es/" },
  },

  // ======================================================
  //                        DEPORTE
  // ======================================================
  {
    id: "cuanto-ejercicio-necesitas",
    categoria: "deporte",
    tema: "Lo básico",
    imagen: foto(8985622),
    titulo: "¿Cuánto ejercicio necesitas?",
    resumen:
      "La Organización Mundial de la Salud da unas recomendaciones claras para los adultos.",
    texto: [
      "Moverse es una de las mejores cosas que puedes hacer por tu salud: mejora el corazón, los huesos, el sueño y el estado de ánimo, y reduce el riesgo de muchas enfermedades.",
      "La OMS resume lo mínimo recomendable en dos partes: actividad para el corazón (cardio) y ejercicios de fuerza. Si haces más, los beneficios aumentan.",
    ],
    puntos: [
      "Entre 150 y 300 minutos a la semana de actividad moderada (caminar rápido, bici suave), o entre 75 y 150 minutos de actividad intensa (correr, HIIT).",
      "Al menos 2 días a la semana de ejercicios de fuerza que trabajen los grandes grupos musculares.",
      "Pasar menos tiempo sentado: levántate y muévete un poco cada hora.",
      "Cualquier cantidad cuenta: algo siempre es mejor que nada.",
    ],
    clave: "Lo más importante no es la rutina perfecta, sino la que puedes mantener.",
    fuente: { nombre: "OMS – Actividad física", url: "https://www.who.int/es/news-room/fact-sheets/detail/physical-activity" },
  },
  {
    id: "dias-de-entrenamiento-por-semana",
    categoria: "deporte",
    tema: "Planificación",
    imagen: foto(5417666),
    titulo: "Cuántos días entrenar a la semana",
    resumen:
      "No hace falta ir al gimnasio todos los días. Lo importante es repartir bien el trabajo y descansar.",
    texto: [
      "El número ideal de días depende de tu nivel, tu tiempo y tu objetivo. Más días no siempre es mejor: si no te recuperas, rindes menos.",
      "Los estudios indican que entrenar cada grupo muscular unas 2 veces por semana funciona mejor que hacerlo solo una vez, así que lo importante es cómo organizas esos días.",
    ],
    puntos: [
      "Principiante: 2-3 días a la semana de cuerpo completo (fullbody) es perfecto para empezar.",
      "Intermedio: 3-4 días, por ejemplo torso y pierna alternos.",
      "Avanzado: 4-6 días, dividiendo por grupos musculares, siempre que descanses y duermas bien.",
      "Intenta trabajar cada músculo unas 2 veces por semana.",
      "Deja al menos 1-2 días de descanso completo o activo (caminar, estirar).",
    ],
    clave: "Es mejor entrenar 3 días todas las semanas que 6 días una semana y ninguno la siguiente.",
    fuente: { nombre: "Schoenfeld y col. – Frecuencia de entrenamiento e hipertrofia (2016)", url: "https://pubmed.ncbi.nlm.nih.gov/27102172/" },
  },
  {
    id: "cuanto-debe-durar-un-entrenamiento",
    categoria: "deporte",
    tema: "Planificación",
    imagen: foto(4114778),
    titulo: "Cuánto debe durar un entrenamiento",
    resumen:
      "Un buen entrenamiento no tiene por qué ser eterno. Calidad antes que cantidad.",
    texto: [
      "Pasar dos horas en el gimnasio no significa entrenar mejor. Muchas veces, sesiones más cortas y centradas dan los mismos resultados y son más fáciles de mantener.",
      "Lo que más alarga un entrenamiento es el descanso entre series y el tiempo mirando el móvil, así que tenerlo planificado ayuda mucho.",
    ],
    puntos: [
      "Entrenamiento de fuerza: entre 45 y 75 minutos suele ser suficiente, incluyendo el calentamiento.",
      "HIIT: con 15-30 minutos de trabajo intenso es suficiente.",
      "Descanso entre series: 2-3 minutos en ejercicios pesados (sentadilla, peso muerto) y 1-2 minutos en ejercicios más ligeros.",
      "Si tienes poco tiempo, prioriza los ejercicios básicos y haz menos series de las accesorias.",
      "Un entreno corto siempre es mejor que no entrenar.",
    ],
    fuente: { nombre: "ACSM – Progresión en el entrenamiento de fuerza", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" },
  },
  {
    id: "series-por-grupo-muscular",
    categoria: "deporte",
    tema: "Planificación",
    imagen: foto(4164763),
    titulo: "Cuántas series hacer por grupo muscular",
    resumen:
      "El volumen (series a la semana) es una de las claves para ganar músculo. Aquí tienes unas cifras orientativas.",
    texto: [
      "Para ganar músculo y fuerza, lo que más cuenta es el número total de series «efectivas» que haces por músculo a la semana, es decir, series en las que te quedas cerca de no poder hacer más repeticiones.",
      "Más series dan mejores resultados hasta cierto punto. A partir de ahí, solo añaden cansancio. Empieza por abajo y sube poco a poco.",
    ],
    puntos: [
      "Principiante: unas 6-10 series por grupo muscular a la semana.",
      "Intermedio y avanzado: entre 10 y 20 series por grupo muscular a la semana.",
      "Repártelas en 2 o más días (por ejemplo, 10 series de pierna = 5 el lunes y 5 el jueves).",
      "Por serie, entre 6 y 15 repeticiones es un buen rango para ganar músculo.",
      "Los músculos pequeños (bíceps, tríceps, hombro) ya trabajan en los ejercicios grandes: no necesitan tantas series aparte.",
    ],
    clave: "Si no te recuperas de una semana a otra, baja series antes que peso.",
    fuente: { nombre: "Schoenfeld y col. – Volumen de entrenamiento e hipertrofia (2017)", url: "https://doi.org/10.1080/02640414.2016.1210197" },
  },
  {
    id: "por-que-calentar-y-estirar",
    categoria: "deporte",
    tema: "Lo básico",
    imagen: foto(8401136),
    titulo: "Por qué es bueno calentar y estirar",
    resumen:
      "Calentar prepara el cuerpo para el esfuerzo; estirar mejora tu movilidad. Cada uno tiene su momento.",
    texto: [
      "Calentar sube la temperatura de tus músculos, aumenta el riego sanguíneo y prepara las articulaciones. Así te mueves mejor, levantas más y reduces el riesgo de lesión.",
      "Estirar mejora la flexibilidad y la movilidad, pero no conviene hacer estiramientos largos y quietos justo antes de levantar peso, porque pueden restar un poco de fuerza. Lo mejor es dejarlos para el final o para otro momento.",
    ],
    puntos: [
      "Calentamiento (5-10 min): empieza con 3-5 minutos de cardio suave (bici, comba, caminar rápido).",
      "Sigue con movilidad dinámica: círculos de hombros y caderas, sentadillas sin peso, zancadas, rotaciones de tronco.",
      "Haz 1-2 series de aproximación con poco peso antes del primer ejercicio.",
      "Estiramientos estáticos (mantener la postura 20-30 segundos): mejor al terminar o en días de descanso.",
      "Estirar con regularidad mejora tu rango de movimiento y te ayuda a hacer mejor los ejercicios.",
    ],
    clave: "Antes de entrenar, muévete. Después de entrenar, estira.",
    fuente: { nombre: "Behm y col. – Efectos del estiramiento en el rendimiento (2016)", url: "https://pubmed.ncbi.nlm.nih.gov/26642915/" },
  },
  {
    id: "cardio-antes-o-despues-de-pesas",
    categoria: "deporte",
    tema: "Entrenamiento",
    imagen: foto(3888343),
    titulo: "¿Cardio antes o después de las pesas?",
    resumen:
      "Una de las dudas más comunes del gimnasio. La respuesta depende de tu objetivo.",
    texto: [
      "Cuando haces cardio y fuerza el mismo día, lo que hagas primero se hace con más energía. Por eso el orden importa sobre todo si tienes un objetivo claro.",
      "Para la mayoría de personas que quieren ganar fuerza o músculo, lo recomendable es hacer primero las pesas. Si tu objetivo es mejorar en carrera o resistencia, al revés.",
    ],
    puntos: [
      "Si tu objetivo es fuerza o músculo: primero pesas y después cardio.",
      "Si tu objetivo es resistencia (correr una carrera, por ejemplo): primero cardio.",
      "Un cardio suave de 5-10 minutos al principio no cuenta como problema: es tu calentamiento.",
      "Si puedes, separa el cardio intenso y las pesas en días distintos o con varias horas de diferencia.",
      "Para la salud general, lo importante es hacer las dos cosas, sea en el orden que sea.",
    ],
    fuente: { nombre: "Murlasits y col. – Orden del entrenamiento concurrente (2018)", url: "https://pubmed.ncbi.nlm.nih.gov/28783467/" },
  },
  {
    id: "primero-la-tecnica",
    categoria: "deporte",
    tema: "Entrenamiento",
    imagen: foto(15679570),
    titulo: "Primero la técnica, luego el peso",
    resumen:
      "Hacer bien los ejercicios es la mejor forma de progresar y de no lesionarte.",
    texto: [
      "Levantar mucho peso con mala técnica es la forma más rápida de lesionarse y, además, hace que el músculo que quieres trabajar no reciba todo el esfuerzo.",
      "Dedicar las primeras semanas a aprender bien los movimientos es una inversión: después podrás subir peso con seguridad durante mucho tiempo.",
    ],
    puntos: [
      "Aprende cada ejercicio con poco peso o con tu propio peso corporal.",
      "Controla el movimiento, sobre todo al bajar. Nada de rebotes ni tirones.",
      "Grábate o usa un espejo para revisar tu postura.",
      "Si un ejercicio te da dolor (no confundir con esfuerzo), para y revísalo.",
      "Los ejercicios básicos (sentadilla, peso muerto, flexiones, remo, press) te dan mucho con poco.",
    ],
    fuente: { nombre: "ACSM – Recomendaciones para el entrenamiento de fuerza", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" },
  },
  {
    id: "como-progresar",
    categoria: "deporte",
    tema: "Entrenamiento",
    imagen: foto(703014),
    titulo: "Cómo progresar sin estancarte",
    resumen:
      "Para seguir mejorando tu cuerpo necesita un reto un poco mayor cada cierto tiempo. Es la sobrecarga progresiva.",
    texto: [
      "Tu cuerpo se adapta a lo que le pides. Si siempre haces lo mismo, con el mismo peso y las mismas repeticiones, llega un momento en que deja de cambiar.",
      "La sobrecarga progresiva consiste en ir aumentando el reto poco a poco. No hace falta que sea mucho: pequeños avances constantes suman muchísimo con los meses.",
    ],
    puntos: [
      "Puedes progresar subiendo el peso, haciendo más repeticiones, más series o descansando un poco menos.",
      "Sube poco a poco: un pequeño aumento cada 1-2 semanas es suficiente.",
      "Apunta tus entrenamientos (puedes usar MiFit) para saber qué hiciste la última vez.",
      "Deja 1-3 repeticiones «en la recámara»: no hace falta llegar al fallo en cada serie.",
      "Cada 4-8 semanas, una semana más suave (descarga) ayuda a recuperarte.",
    ],
    fuente: { nombre: "ACSM – Progresión en el entrenamiento de fuerza", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" },
  },
  {
    id: "descansar-tambien-es-entrenar",
    categoria: "deporte",
    tema: "Recuperación",
    imagen: foto(4587698),
    titulo: "Descansar también es entrenar",
    resumen:
      "El músculo no crece mientras entrenas, sino mientras te recuperas. Saltarte el descanso te frena.",
    texto: [
      "El entrenamiento es el estímulo, pero la mejora llega durante el descanso, cuando el cuerpo repara y refuerza lo que has trabajado.",
      "Si encadenas entrenos duros sin recuperarte, el cansancio se acumula, el rendimiento baja y aumenta el riesgo de lesión.",
    ],
    puntos: [
      "Deja unas 48 horas antes de volver a entrenar fuerte el mismo grupo muscular.",
      "Los días de descanso pueden ser activos: caminar, nadar suave, movilidad o yoga.",
      "Las agujetas son normales al empezar o al cambiar de rutina, y suelen irse en 2-3 días.",
      "Señales de que necesitas más descanso: cansancio que no se va, peor rendimiento, dormir mal o falta de ganas.",
    ],
    fuente: { nombre: "ACSM – Progresión en el entrenamiento de fuerza", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" },
  },
  {
    id: "dormir-bien",
    categoria: "deporte",
    tema: "Recuperación",
    imagen: foto(6940880),
    titulo: "Dormir bien para rendir mejor",
    resumen:
      "Mientras duermes tu cuerpo repara músculos, regula el hambre y recarga la energía.",
    texto: [
      "El sueño es probablemente la herramienta de recuperación más potente (y gratis) que existe. Durante la noche se liberan hormonas que ayudan a reparar los tejidos.",
      "Dormir poco no solo te hace rendir peor: también aumenta el hambre, sobre todo de cosas dulces, y empeora tu estado de ánimo.",
    ],
    puntos: [
      "Los adultos necesitan entre 7 y 9 horas de sueño cada noche.",
      "Intenta acostarte y levantarte a horas parecidas, también el fin de semana.",
      "Evita pantallas y entrenamientos muy intensos justo antes de dormir.",
      "Ojo con la cafeína (café, té, bebidas energéticas) por la tarde: su efecto dura varias horas.",
      "Una habitación oscura, fresca y silenciosa ayuda a descansar mejor.",
    ],
    fuente: { nombre: "American Academy of Sleep Medicine – Horas de sueño recomendadas", url: "https://aasm.org/resources/pdf/pressroom/adult-sleep-duration-consensus.pdf" },
  },
  {
    id: "lesiones-comunes",
    categoria: "deporte",
    tema: "Salud",
    imagen: foto(7339492),
    titulo: "Lesiones comunes y cómo evitarlas",
    resumen:
      "La mayoría de lesiones en el gimnasio vienen de hacer demasiado, demasiado pronto o con mala técnica.",
    texto: [
      "Las lesiones son una de las principales razones por las que la gente deja de entrenar. La buena noticia es que muchas se pueden prevenir con sentido común.",
      "Aprender a diferenciar la molestia normal del esfuerzo de un dolor que avisa de algo es clave para saber cuándo parar.",
    ],
    puntos: [
      "Las zonas que más sufren: hombros, espalda baja, rodillas y muñecas.",
      "Aumenta la carga poco a poco y no te compares con nadie.",
      "Trabaja la movilidad y los músculos que se olvidan (espalda alta, glúteo medio, core).",
      "Agujetas = molestia muscular general. Dolor agudo, punzante o en una articulación = para.",
      "Si un dolor dura más de unos días o empeora, consulta con un fisioterapeuta o médico.",
    ],
    clave: "El dolor no es una señal de que lo estás haciendo bien.",
    fuente: { nombre: "MedlinePlus – Lesiones deportivas", url: "https://medlineplus.gov/spanish/sportsinjuries.html" },
  },
  {
    id: "crear-el-habito",
    categoria: "deporte",
    tema: "Mentalidad",
    imagen: foto(3768722),
    titulo: "Cómo crear el hábito de entrenar",
    resumen:
      "La motivación va y viene. Lo que te hace avanzar es la constancia.",
    texto: [
      "Casi todo el mundo empieza con mucha motivación, pero a las pocas semanas aparecen el cansancio, el trabajo o los planes. Por eso es tan importante convertir el ejercicio en un hábito.",
      "Un hábito se construye con pasos pequeños y repetidos. No necesitas una fuerza de voluntad enorme, sino un plan sencillo que puedas cumplir.",
    ],
    puntos: [
      "Ponte objetivos pequeños y realistas: por ejemplo, entrenar 3 días esta semana.",
      "Agenda tus entrenamientos como una cita más.",
      "Si un día no puedes hacer la rutina completa, haz 15 minutos: cuenta igual.",
      "Celebra tus avances, aunque sean pequeños, y mira cuánto has mejorado.",
      "Busca compañía para entrenar o cuéntale tu objetivo a alguien: es más fácil no fallar.",
    ],
    fuente: { nombre: "OMS – Actividad física", url: "https://www.who.int/es/news-room/fact-sheets/detail/physical-activity" },
  },
];

// Busca un artículo por su id (para la página de cada artículo)
export const buscarArticulo = (id) => articulosGuia.find((a) => a.id === id);
