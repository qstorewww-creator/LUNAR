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

// ---------- Construccion del embed de reglas ----------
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

// ---------- Construccion del embed de premios ----------
function buildPremios() {
  const p = config.premios;
  const lugares = p.lugares
    .map((l) => `${l.icono} **${l.nombre}** ${l.premio}`)
    .join("\n");
  let texto = `**${em("titulo")} ${p.titulo}**\n──────────────────────\n${lugares}`;
  if (p.termina) texto += `\n\n──────────────────────\n🗓️ **TERMINA:** ${p.termina}`;

  const embed = new EmbedBuilder().setColor(config.color).setDescription(texto);
  const files = addBanner(embed, p.banner);
  return { embeds: [embed], files };
}

// ---------- Construccion del embed de rangos ----------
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

const command = new SlashCommandBuilder()
  .setName("banner")
  .setDescription("Envia el banner de un rango a un canal")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addIntegerOption((o) =>
    o
      .setName("numero")
      .setDescription("Numero del banner (1, 2, 3...)")
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(config.ranks.length)
  )
  .addChannelOption(canalOpt);

const reglasCommand = new SlashCommandBuilder()
  .setName("reglas")
  .setDescription("Envia el embed de reglas a un canal")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator
