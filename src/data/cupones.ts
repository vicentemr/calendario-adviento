// Los 31 cupones del calendario, uno por día de diciembre.
// (La ventana empañada de /ventana solo usa del 1 al 24.)
//
// Estos son EJEMPLOS para que veas cómo se ve: reemplázalos por los tuyos.
// - titulo:      lo que vale el cupón (corto, se ve grande).
// - descripcion: el detalle, con tus palabras.
// - condiciones: (opcional) la letra chica: cuándo, dónde, cómo canjearlo.
// - emoji:       (opcional) un emoji que va debajo del título, grandote.
//                También vale un emoji personalizado (GIF/PNG cuadradito):
//                guárdalo en public/cupones/ y pon su ruta, p. ej.
//                "/cupones/inca-kola.gif". Se ve del tamaño de un emoji.
// - imagen:      (opcional) una foto o dibujo en vez del emoji. Guárdala en
//                public/cupones/ y escribe la ruta así: "/cupones/masaje.jpg".
//                Si pones imagen, el emoji no se muestra.

export interface Cupon {
  dia: number;
  titulo: string;
  descripcion: string;
  condiciones?: string;
  emoji?: string;
  imagen?: string;
  estado?: string;
}

export const cupones: Cupon[] = [
  { dia: 1, titulo: "Vale por un masaje", emoji: "💆🏻‍♀️", descripcion: "Media hora de masaje en la espalda, sin apuro.", condiciones: "Ampliable si me lo pides bonito.", estado: 'open' },
  { dia: 2, titulo: "Vale por un desayuno en la cama", emoji: "🥞", descripcion: "Jugo de naranja, pan calientito y lo que se te antoje.", condiciones: "Válido un fin de semana o si me levanto temprano.", estado: 'closed' },
  { dia: 3, titulo: "Vale por un antojo a domicilio", emoji: "/cupones/kfc.gif", descripcion: "Me escribes qué se te antoja y te lo pido.", condiciones: "Un KFCito riquito riquito...", estado: 'closed' },
  { dia: 4, titulo: "Vale por una noche de películas", emoji: "🍿", descripcion: "Tú eliges la saga, yo pongo la canchita y la manta.", condiciones: "Sin quejarme de la película o serie. Prometido.", estado: 'closed' },
  { dia: 5, titulo: "Vale por un abrazo largo", emoji: "🤗", descripcion: "De esos que no se sueltan hasta que tú digas.", condiciones: "Canjeable en cualquier momento, sin aviso previo.", estado: 'closed' },
  { dia: 6, titulo: "Vale por un pollito a la brasa", emoji: "/cupones/pollo-brasa.gif", descripcion: "Go pollito de diciembre!", estado: 'closed' },
  { dia: 7, titulo: "Vale por un día sin hacer nada", emoji: "🛋️", descripcion: "Yo me encargo de todo lo demás.", condiciones: "Válido hasta fin de año.", estado: 'closed' },
  { dia: 8, titulo: "Vale por tu postre favorito", emoji: "🍰", descripcion: "Espero te guste.", estado: 'closed' },
  { dia: 9, titulo: "Vale por un paseo de noche", emoji: "🌙", descripcion: "Caminar sin rumbo, de la mano, conversando de todo.", estado: 'closed' },
  { dia: 10, titulo: "Vale por una cena hecha por mí", emoji: "🍝", descripcion: "Me meto a la cocina y te sorprendo.", condiciones: "No me hago responsable del resultado.", estado: 'closed' },
  { dia: 11, titulo: "Vale por ganar una discusión", emoji: "🏆", descripcion: "Una vez, sin pelear: tienes la razón.", condiciones: "Úsalo con sabiduría.", estado: 'closed' },
  { dia: 12, titulo: "Vale por una playlist", emoji: "🎶", descripcion: "Una lista de canciones que me recuerdan a ti.", condiciones: "Intenta escuchar la letra plox.", estado: 'closed' },
  { dia: 13, titulo: "Vale por una sesión de fotos", emoji: "📸", descripcion: "Yo de fotógrafo todo el día, las veces que quieras.", estado: 'closed' },
  { dia: 14, titulo: "Vale por elegir el plan", emoji: "🗺️", descripcion: "Se hace lo que tú digas.", estado: 'closed' },
  { dia: 15, titulo: "Vale por un picnic", emoji: "🚲🧺", descripcion: "Mantita, comida rica y un lugar bonito.", estado: 'closed' },
  { dia: 16, titulo: "Vale por un 'sí' sin preguntas", emoji: "✅", descripcion: "Me pides algo y digo que sí.", condiciones: "Dentro de lo razonable (y un poquito más).", estado: 'closed' },
  { dia: 17, titulo: "Vale por un combo Doom", emoji: "/cupones/doom.webp", descripcion: "Go team de puro locazo.", estado: 'closed' },
  { dia: 18, titulo: "Vale por una tarde de juegos", emoji: "🧩", descripcion: "Juegos de mesa, cartas o lo que quieras jugar.", estado: 'closed' },
  { dia: 19, titulo: "Vale por una cita sorpresa", emoji: "🎁", descripcion: "Yo planeo todo; tú solo te alistas.", condiciones: "Te aviso la hora un día antes.", estado: 'closed' },
  { dia: 20, titulo: "Vale por un recuerdo impreso", emoji: "🖼️", descripcion: "Imprimimos nuestras fotos favoritas del año.", estado: 'closed' },
  { dia: 21, titulo: "Vale por armar el árbol juntos", emoji: "🎄", descripcion: "Con música navideña y chocolatito caliente.", estado: 'closed' },
  { dia: 22, titulo: "Vale por una escapada", emoji: "🚗", descripcion: "Un día fuera de la ciudad, solo tú y yo.", condiciones: "Fecha a coordinar en enero.", estado: 'closed' },
  { dia: 23, titulo: "Vale por una media", emoji: "/cupones/media-navidena.gif", descripcion: "Pa que te abrigues.", condiciones: "Y me dejes usar el mío :v", estado: 'closed' },
  { dia: 24, titulo: "Vale por una Nochebuena juntos", emoji: "⭐", descripcion: "Y por todas las que vengan.", condiciones: "Válido para siempre.", estado: 'closed' },
  { dia: 25, titulo: "Vale por una Inka Kola", emoji: "/cupones/inca-kola.gif", descripcion: "Si la encuentro, la disfrutarás hoy.", estado: 'closed' },
  { dia: 26, titulo: "Vale por una siesta larga", emoji: "😴", descripcion: "Para descansar de tanta cena, bien abrazados.", estado: 'closed' },
  { dia: 27, titulo: "Día de Laura", emoji: "🎂", descripcion: "Feliz cumpleaños amor! Hoy todo se hace como tú quieras.", condiciones: "Incluye torta, velita y regalos.", estado: 'closed' },
  { dia: 28, titulo: "Vale por una broma perdonada", emoji: "🤡", descripcion: "Me la haces y me río igual.", condiciones: "Válido todo el Día de los Inocentes.", estado: 'closed' },
  { dia: 29, titulo: "Vale por un recuento del año", emoji: "📖", descripcion: "Los mejores momentos, contados entre los dos.", estado: 'closed' },
  { dia: 30, titulo: "Vale por una lista de deseos", emoji: "📝", descripcion: "Escribimos juntos lo que queremos para el año que viene.", estado: 'closed' },
  { dia: 31, titulo: "Vale por el primer abrazo del año", emoji: "🥂", descripcion: "A las doce en punto, antes que nadie.", condiciones: "Incluye las doce uvas.", estado: 'closed' },
];
