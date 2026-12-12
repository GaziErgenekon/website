# Coolify ile yayınlama

Bu dal (`test`) statik siteyi (React + Vite) Nginx ile servis eden
Coolify'a hazır bir Docker Compose kurulumu içerir.

## Coolify'da yeni kaynak

1. **+ New** → Git deposu → `https://github.com/GaziErgenekon/website`
2. **Build Pack / Build Strategy**: `Docker Compose`
3. **Branch**: `test`
4. **Base Directory**: `/`
5. **Docker Compose Location**: `/docker-compose.yml`
6. İsteğe bağlı **Environment Variables** (build-time, "Build Variable" seçin):
   - `VITE_REACT_SERVICE_ID`
   - `VITE_REACT_TEMPLATE_ID`
   - `VITE_REACT_PUBLIC_KEY`
   - `VITE_CF_BEACON_TOKEN`
7. **Domains** → Add domain:
   - Service: `website`
   - Internal port: `80`
   - Domain: örn. `https://test.teamergenekon.org`
8. **Deploy**

## Notlar

- Container içinde Nginx `80` portunu dinler; SPA fallback (`/index.html`)
  React Router için hazırdır.
- `VITE_*` değerleri build sırasında gömülür. Değeri değiştirirseniz
  yeniden deploy edin.
- Sağlık kontrolü: `GET /healthz` → `ok`.
