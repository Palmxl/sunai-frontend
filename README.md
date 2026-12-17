# SUNAI · Web de licitaciones

Sitio estático que **solo muestra** lo que producen los agentes de SUNAI (búsqueda en SECOP,
pliegos, análisis jurídico y técnico). No tiene backend, no ejecuta agentes y no guarda secretos.

- Vite + React + TypeScript, rutas con `HashRouter` (funciona en cualquier hosting estático).
- Los datos se leen al abrir la página desde `datos.json`, publicado junto al sitio. Los agentes
  solo tienen que reemplazar ese archivo; no hace falta recompilar.
- El formato de `datos.json` está en `src/tipos.ts` (`version_formato`). Si cambia, se cambia
  también el generador del lado de los agentes.
- `public/datos.json` trae datos **inventados** para la maqueta.

## Comandos

```powershell
npm install
npm run dev       # http://localhost:5173
npm run build     # deja el sitio en dist/
npm run preview   # sirve dist/ para revisarlo
```
# sunai-frontend
