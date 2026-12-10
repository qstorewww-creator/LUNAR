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
} = require("discord.js");
const config = require("./config");

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID) {
  console.error("Faltan DISCORD_TOKEN o CLIENT_ID en las variables de entorno.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// ---------- Emojis ----------
// Al iniciar, el bot sube los PNG de assets/emojis como emojis de la APLICACION
// (funcionan en cualquier servidor, sin permisos extra). Si algo falla usa el respaldo.
const emojiMap = {};

async function loadEmojis() {
  const dir = path.join(__dirname, "assets", "emojis");
  if (!fs.existsSync(dir)) return;
  try {
    const existing = await client.application.emojis.fetch();
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".png"))) {
      const name = path.basename(file, ".png");
      let emoji = existing.find((e) => e.name === name);
      if (!emoji) {
        emoji = await client.application.emojis.create({
          attachment: path.join(dir, file),
          name,
        });
        console.log(`Emoji creado: ${name}`);
      }
      emojiMap[name] = emoji.toString();
    }
  } catch (err) {
    console.error("No pude cargar los emojis de la aplicacion, uso los de respaldo:", err.message);
  }
}

function em(key) {
  const name = config.emojis[key];
  return emojiMap[name] || config.emojisRespaldo[key];
}

// ---------- Construccion del embed ----------
function buildMessage(rank) {
  const lista = (items) => items.map((i) => `${em("check")} ${i}`).join("\n");

  const descripcion =
    `**${em("titulo")} • ${rank.nombre}**\n` +
    `──────────────────────\n` +
    `**${em("seccion")} REQUISITOS:**\n${lista(rank.requisitos)}\n\n` +
    `**${em("seccion")} BENEFICIOS (auto, sin rol):**\n${lista(rank.beneficios)}`;

  const embed = new EmbedBuilder().setColor(config.color).setDescription(descripcion);

  const files = [];
  if (rank.banner) {
    if (/^https?:\/\//i.test(rank.banner)) {
      embed.setImage(rank.banner);
    } else {
      const filePath = path.join(__dirname, rank.banner);
      if (fs.existsSync(filePath)) {
        const name = path.basename(filePath);
        files.push(new AttachmentBuilder(filePath, { name }));
        embed.setImage(`attachment://${name}`);
      } else {
        console.warn(`Banner no encontrado: ${rank.banner}`);
      }
    }
  }
  return { embeds: [embed], files };
}

// ---------- Comando /banner ----------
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
  .addChannelOption((o) =>
    o
      .setName("canal")
      .setDescription("Canal donde se enviara (vacio = este canal)")
      .addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)
  );

client.once("ready", async () => {
  const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);
  const route = GUILD_ID
    ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
    : Routes.applicationCommands(CLIENT_ID);
  await rest.put(route, { body: [command.toJSON()] });
  await loadEmojis();
  console.log(`Bot listo como ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== "banner") return;

  const numero = interaction.options.getInteger("numero");
  const canal = interaction.options.getChannel("canal") || interaction.channel;
  const rank = config.ranks[numero - 1];

  if (!rank) {
    return interaction.reply({ content: "Ese número no existe.", flags: MessageFlags.Ephemeral });
  }

  try {
    await canal.send(buildMessage(rank));
    await interaction.reply({
      content: `Banner ${numero} (${rank.nombre}) enviado a ${canal} ✅`,
      flags: MessageFlags.Ephemeral,
    });
  } catch (err) {
    console.error(err);
    await interaction.reply({
      content:
        "No pude enviarlo. Revisa que el bot tenga permisos de Ver canal, Enviar mensajes y Insertar enlaces/Adjuntar archivos en ese canal.",
      flags: MessageFlags.Ephemeral,
    });
  }
});

client.login(DISCORD_TOKEN);
