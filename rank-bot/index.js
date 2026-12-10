require("dotenv").config();
const fs = require("fs");
const path = require("path");
const {
  Client,
  GatewayIntentBits,
  ChannelType,
  EmbedBuilder,
  AttachmentBuilder,
  REST,
  Routes,
  SlashCommandBuilder,
  PermissionFlagsBits,
  MessageFlags,
  Events,
} = require("discord.js");
const config = require("./config");

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID) {
  console.error("Faltan DISCORD_TOKEN o CLIENT_ID en las variables de entorno.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Imagen por defecto de /bannerfoto (guardala en assets/ con este nombre)
const BANNER_FOTO = "assets/paquetes.png";

// ---------- Emojis ----------
const em = (key) => config.emojis[key];

// ---------- Banner (URL o archivo local) ----------
function addBanner(embed, banner) {
  const files = [];
  if (!banner) return files;
  if (/^https?:\/\//i.test(banner)) {
    embed.setImage(banner);
  } else {
    const filePath = path.join(__dirname, banner);
    if (fs.existsSync(filePath)) {
      const name = path.basename(filePath);
      files.push(new AttachmentBuilder(filePath, { name }));
      embed.setImage(`attachment://${name}`);
    } else {
      console.warn(`Banner no encontrado: ${banner}`);
    }
  }
  return files;
}

// ---------- Descarga una imagen subida desde Discord ----------
async function descargarImagen(adjunto) {
  if (!adjunto.contentType || !adjunto.contentType.startsWith("image/")) {
    throw new Error("NO_IMAGEN");
  }
  const res = await fetch(adjunto.url);
  if (!res.ok) throw new Error("DESCARGA");
  const buffer = Buffer.from(await res.arrayBuffer());
  const ext = path.extname(adjunto.name) || ".png";
  return new AttachmentBuilder(buffer, { name: `banner_${Date.now()}${ext}` });
}

// Pone la imagen subida como banner del embed (reemplaza el de config)
async function conImagen(mensaje, adjunto) {
  const archivo = await descargarImagen(adjunto);
  mensaje.files = [archivo];
  mensaje.embeds[0].setImage(`attachment://${archivo.name}`);
  return mensaje;
}

// ---------- Embed de reglas ----------
function buildReglas() {
  const r = config.reglas;
  const secciones = r.secciones
    .map((s) => `**${em("seccion")} ${s.nombre}**\n${s.lineas.join("\n")}`)
    .join("\n\n──────────────────────\n\n");

  const embed = new EmbedBuilder()
    .setColor(config.color)
    .setDescription(
      `**${em("titulo")} ${r.titulo}**\n\n${r.intro}\n\n──────────────────────\n\n${secciones}`
    );
  const files = addBanner(embed, r.banner);
  return { embeds: [embed], files };
}

// ---------- Embed de premios ----------
function buildPremios() {
  const p = config.premios;
  const lugares = p.lugares
    .map((l) => `${em("check")} **${l.nombre}**\n> **${l.premio}**`)
    .join("\n\n");
  let texto = `## ${em("titulo")} ${p.titulo}\n\n${lugares}`;
  if (p.termina) {
    texto += `\n\n──────────────────────\n${em("seccion")} **TERMINA:** ${p.termina}`;
  }

  const embed = new EmbedBuilder().setColor(config.color).setDescription(texto);
  const files = addBanner(embed, p.banner);
  return { embeds: [embed], files };
}

// ---------- Embed de como jugar ----------
function buildComoJugar() {
  const j = config.comoJugar;
  const texto = j.texto
    .replace(/\{#(\w+)\}/g, (_, k) => (j.canales[k] ? `<#${j.canales[k]}>` : `#${k}`))
    .replace(/\{@(\w+)\}/g, (_, k) => (j.roles[k] ? `<@&${j.roles[k]}>` : `@${k}`));

  const embed = new EmbedBuilder().setColor(config.color).setDescription(texto);
  const files = addBanner(embed, j.banner);
  return { embeds: [embed], files };
}

// ---------- Embed de rangos ----------
function buildMessage(rank) {
  const lista = (items) => items.map((i) => `${em("check")} ${i}`).join("\n");

  const descripcion =
    `**${em("titulo")} • ${rank.nombre}**\n` +
    `──────────────────────\n` +
    `**${em("seccion")} REQUISITOS:**\n${lista(rank.requisitos)}\n\n` +
    `**${em("seccion")} BENEFICIOS (auto, sin rol):**\n${lista(rank.beneficios)}`;

  const embed = new EmbedBuilder().setColor(config.color).setDescription(descripcion);
  const files = addBanner(embed, rank.banner);
  return { embeds: [embed], files };
}

// ---------- Comandos ----------
const canalOpt = (o) =>
  o
    .setName("canal")
    .setDescription("Canal donde se enviara (vacio = este canal)")
    .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement);

const imagenOpt = (o) =>
  o
    .setName("imagen")
    .setDescription("Sube un banner desde tu galeria (reemplaza el de la config)");

const admin = PermissionFlagsBits.Administrator;

const commands = [
  new SlashCommandBuilder()
    .setName("banner")
    .setDescription("Envia el banner de un rango a un canal")
    .setDefaultMemberPermissions(admin)
    .addIntegerOption((o) =>
      o
        .setName("numero")
        .setDescription("Numero del banner (1, 2, 3...)")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(config.ranks.length)
    )
    .addChannelOption(canalOpt)
    .addAttachmentOption(imagenOpt),

  new SlashCommandBuilder()
    .setName("reglas")
    .setDescription("Envia el embed de reglas a un canal")
    .setDefaultMemberPermissions(admin)
    .addChannelOption(canalOpt)
    .addAttachmentOption(imagenOpt),

  new SlashCommandBuilder()
    .setName("premios")
    .setDescription("Envia el embed de premios a un canal")
    .setDefaultMemberPermissions(admin)
    .addChannelOption(canalOpt)
    .addAttachmentOption(imagenOpt),

  new SlashCommandBuilder()
    .setName("comojugar")
    .setDescription("Envia el panel de como jugar a un canal")
    .setDefaultMemberPermissions(admin)
    .addChannelOption(canalOpt)
    .addAttachmentOption(imagenOpt),

  new SlashCommandBuilder()
    .setName("panel")
    .setDescription("Crea un panel morado con tu imagen (y titulo/texto opcional)")
    .setDefaultMemberPermissions(admin)
    .addAttachmentOption((o) =>
      o.setName("imagen").setDescription("La imagen del panel").setRequired(true)
    )
    .addStringOption((o) =>
      o.setName("titulo").setDescription("Titulo del panel (opcional)")
    )
    .addStringOption((o) =>
      o.setName("texto").setDescription("Texto debajo del titulo (opcional)")
    )
    .addChannelOption(canalOpt),

  new SlashCommandBuilder()
    .setName("bannerfoto")
    .setDescription("Envia el banner (foto) a un canal")
    .setDefaultMemberPermissions(admin)
    .addChannelOption(canalOpt)
    .addAttachmentOption((o) =>
      o
        .setName("imagen")
        .setDescription("Otra foto a enviar (vacio = usa la guardada en el bot)")
    ),

  new SlashCommandBuilder()
    .setName("subirbanner")
    .setDescription("Sube una imagen/banner suelto a un canal")
    .setDefaultMemberPermissions(admin)
    .addAttachmentOption((o) =>
      o.setName("imagen").setDescription("La imagen a publicar").setRequired(true)
    )
    .addChannelOption(canalOpt),
];

client.once(Events.ClientReady, async () => {
  const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);
  const route = GUILD_ID
    ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
    : Routes.applicationCommands(CLIENT_ID);
  await rest.put(route, { body: commands.map((c) => c.toJSON()) });
  console.log(`Bot listo como ${client.user.tag}`);
});

const NOMBRES = ["banner", "reglas", "premios", "comojugar", "panel", "bannerfoto", "subirbanner"];

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (!NOMBRES.includes(interaction.commandName)) return;

  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  try {
    const canal = interaction.options.getChannel("canal") || interaction.channel;
    const imagen = interaction.options.getAttachment("imagen");
    let mensaje;
    let etiqueta;

    switch (interaction.commandName) {
      case "banner": {
        const numero = interaction.options.getInteger("numero");
        const rank = config.ranks[numero - 1];
        if (!rank) return interaction.editReply("Ese número no existe.");
        mensaje = buildMessage(rank);
        etiqueta = `Banner ${numero} (${rank.nombre})`;
        break;
      }
      case "reglas":
        mensaje = buildReglas();
        etiqueta = "Reglas";
        break;
      case "premios":
        mensaje = buildPremios();
        etiqueta = "Premios";
        break;
      case "comojugar":
        mensaje = buildComoJugar();
        etiqueta = "Como jugar";
        break;
      case "panel": {
        const titulo = interaction.options.getString("titulo");
        const texto = interaction.options.getString("texto");
        const embed = new EmbedBuilder().setColor(config.color);
        if (titulo) embed.setTitle(titulo);
        if (texto) embed.setDescription(texto.replace(/\\n/g, "\n"));
        mensaje = { embeds: [embed], files: [] };
        etiqueta = "Panel";
        break;
      }
      case "bannerfoto": {
        if (imagen) {
          mensaje = { files: [await descargarImagen(imagen)] };
        } else {
          const ruta = path.join(__dirname, BANNER_FOTO);
          if (!fs.existsSync(ruta)) {
            return interaction.editReply(
              `No encuentro ${BANNER_FOTO}. Súbela a la carpeta assets o adjunta una imagen en la opción imagen.`
            );
          }
          mensaje = { files: [new AttachmentBuilder(ruta)] };
        }
        etiqueta = "Banner";
        break;
      }
      case "subirbanner":
        mensaje = { files: [await descargarImagen(imagen)] };
        etiqueta = "Imagen";
        break;
    }

    if (imagen && !["subirbanner", "bannerfoto"].includes(interaction.commandName)) {
      mensaje = await conImagen(mensaje, imagen);
    }

    await canal.send(mensaje);
    await interaction.editReply(`${etiqueta} enviado a ${canal} ✅`);
  } catch (err) {
    console.error(err);
    const texto =
      err.message === "NO_IMAGEN"
        ? "Ese archivo no es una imagen (usa PNG, JPG, GIF o WEBP)."
        : "No pude enviarlo. Revisa que el bot tenga permisos de Ver canal, Enviar mensajes, Insertar enlaces y Adjuntar archivos en ese canal.";
    await interaction.editReply(texto);
  }
});

client.login(DISCORD_TOKEN);
