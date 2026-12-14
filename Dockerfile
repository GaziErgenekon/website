# syntax=docker/dockerfile:1

# ---- Build stage -------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Vite degiskenleri BUILD aninda bundle'a gomulur; runtime'da okunmaz.
# Coolify'da Environment Variables altinda tanimlayin (Build Variable).
ARG VITE_REACT_SERVICE_ID=""
ARG VITE_REACT_TEMPLATE_ID=""
ARG VITE_REACT_PUBLIC_KEY=""
ARG VITE_CF_BEACON_TOKEN=""

ENV VITE_REACT_SERVICE_ID=$VITE_REACT_SERVICE_ID \
    VITE_REACT_TEMPLATE_ID=$VITE_REACT_TEMPLATE_ID \
    VITE_REACT_PUBLIC_KEY=$VITE_REACT_PUBLIC_KEY \
    VITE_CF_BEACON_TOKEN=$VITE_CF_BEACON_TOKEN

# Lockfile varsa deterministik kurulum, yoksa normal install.
COPY package*.json ./
RUN if [ -f package-lock.json ]; then \
        npm ci --no-audit --no-fund; \
    else \
        npm install --no-audit --no-fund; \
    fi

COPY . .
RUN npm run build

# ---- Runtime stage -----------------------------------------------------
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
