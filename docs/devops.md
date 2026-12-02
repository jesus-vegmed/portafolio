# Arquitectura y operación

## Arquitectura

El sitio es una aplicación estática construida con Astro, TypeScript y colecciones de contenido Markdown/MDX. Astro genera páginas HTML para la portada, notas y casos de estudio, además de sitemap XML y robots.txt; el selector de tema es JavaScript nativo. No se envía un servidor de aplicación al hosting.

Los proyectos y artículos viven en `src/content/projects` y `src/content/notes`. Sus esquemas se validan en `src/content.config.ts`; las notas aceptan Markdown/MDX, imágenes y bloques de código resaltados por Shiki. Las portadas SVG livianas se sirven con dimensiones explícitas, carga diferida en listados y decodificación asíncrona. Los enlaces internos usan el `base` de Astro para funcionar tanto en un dominio raíz como en un repositorio de proyecto de GitHub Pages.

## Desarrollo local

Requiere Bun y Docker con Docker Compose:

```sh
bun install
bun run dev
```

El servidor de desarrollo imprime su URL local. Para compilar y servir con Nginx:

```sh
docker compose up --build
```

Abre <http://localhost:8080>. El contenedor final usa Nginx unprivileged, escucha en el puerto 8080 y contiene únicamente los archivos estáticos generados y la configuración del servidor. El sistema de archivos raíz es de solo lectura y `/tmp` es temporal.

Para detener Compose, usa `Ctrl+C` y luego `docker compose down`.

## CI

`.github/workflows/ci.yml` se ejecuta en cada push a `main` y en pull requests dirigidos a `main`. Instala dependencias estrictamente desde `bun.lock` y detiene el job si falla cualquiera de estas comprobaciones:

1. `bun run check` — diagnóstico Astro.
2. `bun run typecheck` — TypeScript sin emitir archivos.
3. `bun run test` — pruebas Vitest.
4. `bun run build` — build estático de producción.
5. `docker build` — valida la imagen de Nginx.

## CD y GitHub Pages

`.github/workflows/deploy.yml` escucha la finalización de CI. Solo continúa si la ejecución terminó correctamente y corresponde a un push a `main`; por tanto, un pull request no despliega. La acción vuelve a construir el commit validado, publica `dist` como artifact y despliega con el entorno `github-pages`.

Astro lee `GITHUB_REPOSITORY` durante el build. Para `usuario.github.io` u `organizacion.github.io`, usa `/`; para cualquier repositorio de proyecto usa `/<nombre-del-repositorio>/`. `site` apunta al dominio de GitHub Pages indicado para el portafolio. El despliegue de Pages sirve HTML estático; Docker se utiliza para desarrollo y validación, no como hosting.

En los ajustes del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions**. Los workflows limitan los permisos y el despliegue usa concurrencia para evitar ejecuciones simultáneas.

## Variables de contacto

El correo y LinkedIn son opcionales y no se inventan. Para mostrarlos durante el build, define `PUBLIC_CONTACT_EMAIL` y/o `PUBLIC_LINKEDIN_URL` en el entorno local o como Actions variables del repositorio; `.env.example` muestra los nombres disponibles. Si no están definidos, solo aparece el enlace público de GitHub.

## Errores frecuentes

- **El build no encuentra el lockfile:** ejecuta `bun install` después de cambiar dependencias y confirma que `bun.lock` está versionado.
- **Los enlaces llevan a una ruta incorrecta en Pages:** verifica el nombre exacto de `GITHUB_REPOSITORY` y comprueba que las rutas internas se generen mediante `withBase`.
- **Pages no inicia:** confirma que GitHub Pages usa la fuente **GitHub Actions** y que el commit de `main` tiene un CI exitoso.
- **Docker no publica la página:** revisa que el puerto `8080` del host esté libre; Nginx escucha en `8080` dentro del contenedor.
- **Falla una colección de contenido:** valida los campos y tipos requeridos en el esquema de `src/content.config.ts`.
- **No aparecen correo o LinkedIn:** configura las variables `PUBLIC_CONTACT_EMAIL` y `PUBLIC_LINKEDIN_URL` antes de compilar.

## Rendimiento y Lighthouse

Performance, Accessibility, Best Practices y SEO por encima de 95 son objetivos de calidad, no resultados medidos. Mide el build desplegado con Lighthouse antes de comunicar puntuaciones; las fuentes externas pueden no estar disponibles en redes con bloqueo de terceros.

## Flujo

```mermaid
flowchart LR
    Developer[Developer] --> GitHub[GitHub]
    GitHub --> CI[CI]
    CI --> Tests[Tests]
    Tests --> Build[Build]
    Build --> Docker[Docker Validation]
    Docker --> CD[CD]
    CD --> Pages[GitHub Pages]
```
