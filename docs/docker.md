# Docker Deployment

## What This Docker Setup Does

The app is a Vite single-page React application. Docker packages it in two stages:

1. `node:20-alpine` installs dependencies and runs `npm run build`.
2. `nginx:1.27-alpine` serves the generated `dist` files.

Nginx is configured with SPA fallback, so direct navigation to client-side routes will still return `index.html`.

## Environment Variables

The local `.env` file is ignored by both git and Docker.

For Docker, pass the Pixabay key at container runtime:

```bash
docker run --rm -p 8080:80 \
  -e VITE_PIXABAY_API_KEY=your_key_here \
  image-search-mvp
```

At startup, `docker-entrypoint.d/40-env-js.sh` writes:

```txt
/usr/share/nginx/html/env.js
```

The React app reads `window.__APP_CONFIG__.VITE_PIXABAY_API_KEY` first, then falls back to Vite build-time env. This keeps the Docker image reusable across environments.

Important: because this is a frontend-only app, the Pixabay key is still visible in the browser. Docker prevents the key from being committed or baked into the image, but it does not make a frontend API key private.

## Local Commands

Build:

```bash
docker build -t image-search-mvp .
```

Run:

```bash
docker run --rm -p 8080:80 \
  -e VITE_PIXABAY_API_KEY=your_key_here \
  image-search-mvp
```

Open:

```txt
http://localhost:8080
```

## Where Docker Can Be Hosted

Vercel is still the simplest fit for this project because the app is static frontend output. Vercel does not run Docker containers directly; it builds and serves supported frontend projects from Git or CLI deployments.

Docker hosting is useful when you want the same container image locally, in staging, and in production. Suitable options include:

- Render Web Service with Dockerfile.
- Fly.io app from Dockerfile.
- Railway service from Dockerfile.
- Google Cloud Run.
- AWS ECS, App Runner, or Elastic Beanstalk Docker.
- Azure Container Apps.
- DigitalOcean App Platform or Droplets.
- Any VPS with Docker and a reverse proxy.

For this project, use Vercel unless you specifically want container portability or plan to add a backend/proxy later.
