# Jesús Vega — Portafolio

Portafolio editorial de ingeniería construido con Astro, TypeScript estricto, Markdown/MDX y estilos CSS. La experiencia es estática; la selección de tema utiliza JavaScript nativo.

## Requisitos

- Bun
- Docker con Docker Compose (para ejecución en contenedor)

## Desarrollo

```sh
bun install
bun run dev
```

## Verificación y producción

```sh
bun run check
bun run typecheck
bun run test
bun run build
docker compose up --build
```

Docker sirve el sitio en <http://localhost:8080>. La arquitectura, workflows, configuración de GitHub Pages y solución de problemas están en [docs/devops.md](docs/devops.md).

El correo y LinkedIn son configurables con `PUBLIC_CONTACT_EMAIL` y `PUBLIC_LINKEDIN_URL`; no se muestran datos de contacto no proporcionados.
