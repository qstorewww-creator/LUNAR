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
          "4 | No practiques ningún tipo de
