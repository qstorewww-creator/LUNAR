// ====== EDITA AQUI: color, nombres y textos ======
// El numero de /banner corresponde al orden: 1 = primer bloque, 2 = segundo, etc.
module.exports = {
  // Color morado de la barra lateral del embed
  color: 0x9b30ff,

  // Emojis (formato <:nombre:ID>)
  emojis: {
    titulo: "<:luna_titulo:1580386188190290012>",
    seccion: "<:luna_next:1580386186269298688>",
    check: "<:luna_check:1580386184335728700>",
  },

  // ====== REGLAS (comando /reglas) ======
  reglas: {
    titulo: "REGLAS DE LUNAR RANKING",
    intro:
      "Bienvenidos a LUNAR para mantener una relación en armonía respetar las sig reglas:",
    banner: "assets/reglas.png", // pon null si no quieres banner
    secciones: [
      {
        nombre: "Reglas de comportamiento:",
        lineas: [
          "1 | Respeta los términos de Discord.",
          "2 | Respeta las directrices.",
          "3 | Respeta a los miembros del servidor.",
          "4 | No practiques ningún tipo de divulgación.",
          "5 | No compartas contenido para adultos, gore",
          "6 | Seguir las reglas del servidor.",
        ],
      },
      {
        nombre: "Reglas De los canales de texto:",
        lineas: [
          "7 | No envíes ningún tipo de spam.",
          "8 | Evita etiquetar a la administración y al personal sin motivo.",
          "9 | No practiques ningún tipo de comercio.",
          "10 | Cualquier discriminación resultará en un baneo.",
        ],
      },
      {
        nombre: "Regla de los canales de voz:",
        lineas: [
          "11 | Utiliza el canal para conversar y hacer amigos.",
          "12 | No compartas contenido para adultos en vivo.",
          "13 | Evita ruidos molestos y bardeo sin estar en el canal que es para eso.",
          "14 | No utilices modificadores de voz para hacerte pasar por mujer.",
          "15 | No esta permitido promocionar discord, lleva ban.",
          "16 | No incites ni participes en peleas.",
        ],
      },
    ],
  },

  // ====== PREMIOS (comando /premios) ======
  premios: {
    titulo: "PREMIOS",
    banner: "assets/premios.png", // pon null si no quieres banner
    lugares: [
      { icono: "🥇", nombre: "PRIMER LUGAR:", premio: "100 USD" },
      { icono: "🥈", nombre: "SEGUNDO LUGAR:", premio: "50 USD" },
      { icono: "🥉", nombre: "TERCER LUGAR:", premio: "DISCORD NITRO x3 meses" },
    ],
    termina: "ENERO 30, 2027", // pon null si no quieres esta linea
  },

  ranks: [
    // ---------- 1 ----------
    {
      nombre: "SHADOW OF THE LUNAR",
      requisitos: ["Completar **340 partidas**.", "Buen comportamiento."],
      beneficios: [
        "Recibe **500.000 puntos**.",
        "**20h** puntos X2.",
        "**20h** protección de puntos.",
        "**40 giros** de ruleta.",
        "**5.000 UCH COINS**.",
        "**5 tickets** de ruleta.",
      ],
      banner: "assets/banner1.png",
    },
    // ---------- 2 ----------
    {
      nombre: "MOON GUARDIAN",
      requisitos: ["Completar **280 partidas**.", "Buen comportamiento."],
      beneficios: [
        "Recibe **380.000 puntos**.",
        "**16h** puntos X2.",
        "**16h** protección de puntos.",
        "**28 giros** de ruleta.",
        "**2.500 UCH COINS**.",
        "**2 tickets** de ruleta.",
      ],
      banner: "assets/banner2.png",
    },
    // ---------- 3 ----------
    {
      nombre: "LUNAR HUNTER",
      requisitos: ["Completar **220 partidas**.", "Buen comportamiento."],
      beneficios: [
        "Recibe **240.000 puntos**.",
        "**12h** puntos X2.",
        "**12h** protección de puntos.",
        "**18 giros** de ruleta.",
        "**1.200 UCH COINS**.",
      ],
      banner: "assets/banner3.png",
    },
    // ---------- 4 ----------
    {
      nombre: "OF THE ELITE",
      requisitos: ["Completar **160 partidas**.", "Buen comportamiento."],
      beneficios: [
        "Recibe **160.000 puntos**.",
        "**8h** puntos X2.",
        "**8h** protección de puntos.",
        "**10 giros** de ruleta.",
        "**500 UCH COINS**.",
      ],
      banner: "assets/banner4.png",
    },
    // ---------- 5 ----------
    {
      nombre: "OF THE LEGEND",
      requisitos: ["Completar **100 partidas**.", "Buen comportamiento."],
      beneficios: [
        "Recibe **80.000 puntos**.",
        "**4h** puntos X2.",
        "**4h** protección de puntos.",
        "**5 giros** de ruleta.",
      ],
      banner: "assets/banner5.png",
    },
  ],
};
