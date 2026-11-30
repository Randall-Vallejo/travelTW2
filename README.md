# TravelBol – React + TypeScript + Vite

Sitio web de turismo con tres secciones: Inicio, Destino y Promociones.

## Instalación y ejecución

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Mejoras SEO incluidas

- `react-helmet-async` está integrado mediante `HelmetProvider` en `src/main.tsx`.
- El componente reutilizable `src/components/SEO.tsx` configura título, descripción, palabras clave, autor, robots, canonical, Open Graph y Twitter Cards.
- Cada página (`Home`, `Destino` y `Promociones`) tiene metadatos propios.
- Las imágenes incluyen `alt`, dimensiones y carga diferida cuando corresponde.
- Se utiliza HTML semántico (`main`, `header`, `nav`, `section`) y enlaces con textos descriptivos.
- Existe una página 404 con `noindex`.
- `public/robots.txt` permite el rastreo del sitio.
- `vercel.json` configura la reescritura necesaria para que React Router funcione al abrir directamente una ruta.

## Revisar con Lighthouse

1. Ejecuta `npm run dev` o despliega el proyecto.
2. Abre el sitio en Chrome.
3. Presiona F12 y entra en **Lighthouse**.
4. Selecciona Performance, Accessibility, Best Practices y SEO.
5. Ejecuta el análisis en modo móvil y guarda el reporte.

Los resultados de Lighthouse dependen también del entorno, la red y el dispositivo. Vuelve a ejecutar la auditoría después del despliegue para registrar los puntajes reales.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio Git.
2. Entra a Vercel e importa ese repositorio.
3. Framework Preset: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Despliega y utiliza la URL asignada para revisar Lighthouse.

Cuando tengas la URL definitiva de Vercel, comprueba las etiquetas canonical y Open Graph compartiendo cada página. El componente SEO construye las URL absolutas usando el dominio actual.
