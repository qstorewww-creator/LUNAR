# Bot GNG

Cada archivo `textos/NOMBRE.txt` se convierte en el comando `!NOMBRE`.
- `textos/reglas.txt` -> `!reglas`
- `textos/anuncio.txt` -> `!anuncio`
- `!comandos` muestra la lista.

La primera línea del .txt, si empieza con `# `, es el título del embed.

## Railway
1. Variable de entorno: `DISCORD_TOKEN`
2. Start command (si no toma el Procfile): `python bot.py`
3. En el Developer Portal -> Bot -> activar **Message Content Intent**.
