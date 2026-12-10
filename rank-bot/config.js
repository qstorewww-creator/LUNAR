// ====== EDITA AQUI: color, nombres y textos ======
// El numero de /banner corresponde al orden: 1 = primer bloque, 2 = segundo, etc.
module.exports = {
  // Color morado de la barra lateral del embed
  color: 0x9b30ff,

  // Emojis (formato <:nombre:ID>)
  // IMPORTANTE: pon aqui los IDs de tus emojis actuales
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
    banner: null, // ej: "assets/reglas.png" (opcional)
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
