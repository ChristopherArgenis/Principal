# Origen

Copia sin cambios de `skills/find-skills` de https://github.com/vercel-labs/skills (commit f58cf8a, licencia MIT).

En sesiones en la nube el buscador falla si no usa el proxy. Se corre así (sin enviar estadísticas):

`NODE_USE_ENV_PROXY=1 DISABLE_TELEMETRY=1 npx -y skills find <tema>`
