# Docker Deployment: ETA Technology

A multi-stage production container builds the Vite bundle and prerenders all localized HTML routes on Node 22 Alpine, then serves static files with Nginx 1.27 Alpine using security headers that mirror `vercel.json`.

## Build and run with Docker Compose

```sh
docker compose up --build -d
```

Open `http://127.0.0.1:8080/en` or `http://127.0.0.1:8080/ar`.

To build with a canonical production origin (enabling sitemap URLs and indexing):

```sh
VITE_SITE_URL=https://your-domain.example docker compose up --build -d
```

## Build and run with Docker CLI

```sh
docker build -t eta-technology-web --build-arg VITE_SITE_URL=https://your-domain.example .
docker run --rm -p 8080:8080 eta-technology-web
```

## Verify routes and security headers

```sh
curl -I http://127.0.0.1:8080/en
curl -I http://127.0.0.1:8080/ar/services
curl -I http://127.0.0.1:8080/ar/does-not-exist
```

Expected status codes:
- `/en` and `/ar/services` → `200 OK` with `Content-Security-Policy` header
- `/ar/does-not-exist` → `404 Not Found` serving `ar-404.html`
- `/assets/*` → `Cache-Control: public, max-age=31536000, immutable`

## Stop and clean up

```sh
docker compose down
```
