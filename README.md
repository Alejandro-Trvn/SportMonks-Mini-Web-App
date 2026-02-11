# SportMonks App

Aplicacion web en React + Vite para visualizar equipos de futbol y sus detalles, consumiendo la API de SportMonks mediante un proxy local en Node/Express.

## Stack

- Frontend: React 19 + Vite
- Backend local (proxy): Node.js + Express
- API externa: SportMonks Football/Core v3

## Requisitos

- Node.js 18+ (recomendado Node.js 20+)
- npm 9+

## Configuracion

1. Instalar dependencias del frontend (raiz):

```bash
npm install
```

2. Instalar dependencias del proxy:

```bash
cd proxy
npm install
```

3. Configurar token de SportMonks:

- Copiar `proxy/.env.example` a `proxy/.env`
- Definir `SPORTMONKS_TOKEN` en `proxy/.env`

Ejemplo:

```env
SPORTMONKS_TOKEN=TU_TOKEN_PERSONAL_AQUI
```

## Levantar todo con un solo comando

Desde la raiz del proyecto:

```bash
npm run dev:all
```

Este comando inicia:

- Proxy en `http://localhost:3001`
- Frontend Vite en `http://localhost:5173` (puerto por defecto)

## Scripts (raiz)

- `npm run dev`: inicia solo frontend
- `npm run build`: build de produccion
- `npm run preview`: previsualiza build
- `npm run lint`: ejecuta ESLint
- `npm run dev:all`: inicia proxy + frontend en paralelo

## Endpoints locales del proxy

- `GET /api/teams`
- `GET /api/venues/:id`
- `GET /api/countries/:id`
- `GET /api/teams/:id/last-matches`

Base URL local usada por el frontend: `http://localhost:3001/api`
