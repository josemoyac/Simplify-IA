# José Moya Carrasco · Asesor estratégico

La portada funciona como web estática y dentro de Next.js. Para verla en local, abre `index.html`. Para publicar la versión estática, conserva junto a ese archivo la carpeta `public/asesoria` con los vídeos, imágenes, fuentes, estilos y JavaScript.

## Actualizar la portada

Edita el HTML de la raíz y ejecuta `node scripts/portada.mjs` para regenerar la versión de Next.js. Los recursos se comparten entre ambas versiones. La regla de `next.config.mjs` sirve la nueva portada en `/` y conserva las demás rutas del proyecto.

El formulario de la portada abre un borrador de correo en el dispositivo del visitante. El envío se completa en su aplicación de correo.

## Desarrollo

```bash
npm install
npm run dev
```

## Endpoint de contacto

La página anterior de contacto envía un POST JSON a `/api/contact`. Actualmente solo hace `console.log`. Para conectarlo con un servicio SMTP/API real, reemplaza el contenido de `app/api/contact/route.ts`.

## Añadir nuevos posts

Guarda archivos `.mdx` en `content/posts` con frontmatter (`title`, `description`, `readingTime`, `category`). Se generan automáticamente en `/recursos`.
