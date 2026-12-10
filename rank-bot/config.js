// ====== EDITA AQUI: color, nombres y textos ======
// El numero de /banner corresponde al orden: 1 = primer bloque, 2 = segundo, etc.
module.exports = {
  // Color morado de la barra lateral del embed
  color: 0x9b30ff,

  // Emojis de la aplicacion: el bot los sube solo desde assets/emojis/ (nombre del PNG)
  emojis: { titulo: "luna_titulo", seccion: "luna_next", check: "luna_check" },
  // Respaldo si no se pueden cargar los de arriba
  emojisRespaldo: { titulo: "🌙", seccion: "🟣", check: "✅" },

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
