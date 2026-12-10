// Comandos de texto: cada archivo textos/NOMBRE.txt => comando !NOMBRE
// Uso en index.js (después de crear el client):
//   require('./textos-comandos')(client);
const fs = require('fs');
const path = require('path');
const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');

const PREFIJO = '!';
const COLOR = 0x2f5fe0;
const CARPETA = path.join(__dirname, 'textos');

function cargarTextos() {
  const mapa = new Map();
  for (const archivo of fs.readdirSync(CARPETA)) {
    if (!archivo.endsWith('.txt')) continue;
    const nombre = archivo.slice(0, -4).toLowerCase();
    mapa.set(nombre, path.join(CARPETA, archivo));
    if (nombre.endsWith('s')) mapa.set(nombre.slice(0, -1), path.join(CARPETA, archivo)); // !regla = !reglas
  }
  return mapa;
}

function leerTexto(ruta) {
  let contenido = fs.readFileSync(ruta, 'utf8').trim();
  let titulo = null;
  if (contenido.startsWith('# ')) {
    const i = contenido.indexOf('\n');
    titulo = contenido.slice(2, i === -1 ? undefined : i).trim();
    contenido = i === -1 ? '' : contenido.slice(i + 1).trim();
  }
  return { titulo, contenido };
}

module.exports = (client) => {
  const textos = cargarTextos();

  client.on('messageCreate', async (message) => {
    if (message.author.bot || !message.guild) return;
    if (!message.content.startsWith(PREFIJO)) return;

    const comando = message.content.slice(PREFIJO.length).trim().split(/\s+/)[0].toLowerCase();
    const ruta = textos.get(comando);
    if (!ruta) return;

    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      const aviso = await message.reply('No tienes permisos para usar este comando.');
      setTimeout(() => aviso.delete().catch(() => {}), 5000);
      return;
    }

    try {
      // se lee en cada uso: editas el .txt y no tocas el código
      const { titulo, contenido } = leerTexto(ruta);
      const partes = contenido.match(/[\s\S]{1,4000}/g) || ['(vacío)'];
      for (let i = 0; i < partes.length; i++) {
        const embed = new EmbedBuilder().setColor(COLOR).setDescription(partes[i]);
        if (i === 0 && titulo) embed.setTitle(titulo);
        await message.channel.send({ embeds: [embed] });
      }
      await message.delete().catch(() => {});
    } catch (err) {
      console.error('Error en comando de texto:', err);
    }
  });

  console.log('Comandos de texto:', [...textos.keys()].map((c) => PREFIJO + c).join(', '));
};
