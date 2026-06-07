# Image Search MVP

MVP image search app built with Vite, React, TypeScript, and the Pixabay API.

## Features

- Search images through Pixabay.
- Russian search language by default.
- Toast notification with the number of found images.
- Infinite scroll pagination.
- Responsive image grid.
- Local API key through Vite env variables.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your Pixabay API key to `.env`:

   ```env
   VITE_PIXABAY_API_KEY=your_key_here
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - start Vite development server.
- `npm run build` - type-check and build production assets.
- `npm run preview` - preview production build locally.
- `npm run test` - run tests once.
- `npm run lint` - run ESLint.

## Docker

Build and run the production container:

```bash
docker build -t image-search-mvp .
docker run --rm -p 8080:80 -e VITE_PIXABAY_API_KEY=your_key_here image-search-mvp
```

Open:

```txt
http://localhost:8080
```

The Docker image does not copy `.env`. Runtime configuration is written to
`/env.js` when the container starts.

## Deployment

For Vercel, add `VITE_PIXABAY_API_KEY` in Project Settings -> Environment Variables.

For Docker-based hosting, see `docs/docker.md`.
