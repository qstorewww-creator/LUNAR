# Rank Bot

Bot de Discord que envia embeds de rangos en color morado.

## Uso local
1. `npm install`
2. Copia `.env.example` a `.env` y llena los datos.
3. Pon tu banner en `assets/sombra.png` (o una URL en `config.js`).
4. `npm start`
5. En Discord usa `/banner numero:1 canal:#canal` (el canal es opcional).

## Subir a GitHub
```
git init
git add .
git commit -m "primer commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/rank-bot.git
git push -u origin main
```

## Railway
1. New Project > Deploy from GitHub repo > elige el repo.
2. En Variables agrega: `DISCORD_TOKEN`, `CLIENT_ID` y (opcional) `GUILD_ID`.
3. Railway detecta `npm start` automaticamente.
