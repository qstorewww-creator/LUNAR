import os
import discord
from discord.ext import commands

TOKEN = os.getenv("DISCORD_TOKEN")
PREFIJO = os.getenv("PREFIJO", "!")
COLOR = discord.Color.from_str(os.getenv("COLOR_EMBED", "#2F5FE0"))
CARPETA_TEXTOS = os.path.join(os.path.dirname(__file__), "textos")

intents = discord.Intents.default()
intents.message_content = True  # activar también en el Developer Portal

bot = commands.Bot(command_prefix=PREFIJO, intents=intents, help_command=None)


def leer_texto(ruta):
    """Lee un .txt. Si la primera línea empieza con '# ', es el título del embed."""
    with open(ruta, "r", encoding="utf-8") as f:
        contenido = f.read().strip()
    titulo = None
    if contenido.startswith("# "):
        primera, _, resto = contenido.partition("\n")
        titulo = primera[2:].strip()
        contenido = resto.strip()
    return titulo, contenido


def crear_comando(nombre, ruta):
    @bot.command(name=nombre)
    @commands.has_permissions(administrator=True)
    async def _cmd(ctx):
        # se lee en cada uso: editas el .txt y no hace falta tocar el código
        titulo, texto = leer_texto(ruta)
        # un embed admite 4096 caracteres; si es más largo, se divide
        partes = [texto[i:i + 4000] for i in range(0, len(texto), 4000)] or ["(vacío)"]
        for i, parte in enumerate(partes):
            embed = discord.Embed(
                title=titulo if i == 0 else None,
                description=parte,
                color=COLOR,
            )
            await ctx.send(embed=embed)
        try:
            await ctx.message.delete()
        except discord.Forbidden:
            pass


# Cada archivo textos/<nombre>.txt se convierte en el comando !<nombre>
for archivo in sorted(os.listdir(CARPETA_TEXTOS)):
    if archivo.endswith(".txt"):
        crear_comando(archivo[:-4].lower(), os.path.join(CARPETA_TEXTOS, archivo))


@bot.command(name="comandos")
async def comandos(ctx):
    lista = sorted(c.name for c in bot.commands if c.name != "comandos")
    await ctx.send("Comandos: " + ", ".join(f"`{PREFIJO}{c}`" for c in lista))


@bot.event
async def on_command_error(ctx, error):
    if isinstance(error, commands.MissingPermissions):
        await ctx.send("No tienes permisos para usar este comando.", delete_after=5)
    elif isinstance(error, commands.CommandNotFound):
        return
    else:
        raise error


@bot.event
async def on_ready():
    print(f"Conectado como {bot.user} | comandos: {[c.name for c in bot.commands]}")


if not TOKEN:
    raise SystemExit("Falta la variable DISCORD_TOKEN")

bot.run(TOKEN)
