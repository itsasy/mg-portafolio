# SEO, indexación y rendimiento

## Objetivo
Mejorar el descubrimiento, las versiones lingüísticas y la carga del portafolio publicado sin alterar su identidad visual.

## Alcance
- Sitemaps y directivas de rastreo con el prefijo de GitHub Pages.
- URLs estáticas por idioma para portada y proyectos, canonical y alternates recíprocos.
- Metadatos sociales localizados y navegación de idioma basada en URL.
- Reducir fuentes bloqueantes preservando tipografía; documentar límites del alojamiento.
- Guía de verificación en Search Console y evidencia de rendimiento disponible.

## Restricciones
- No inventar verificaciones de indexación ni métricas de campo.
- No configurar cuentas externas sin acceso autorizado.
- Conservar rutas existentes, diseño, preferencias y base /mg-portafolio.
- No hacer push sin autorización específica.

## Tareas
- [x] T1 — Rutas y metadatos por idioma con enlaces recíprocos.
- [x] T2 — Sitemap y robots adecuados a GitHub Pages.
- [x] T3 — Optimizar fuentes y documentar límites de caché.
- [x] T4 — Validar build y URLs locales; documentar verificación externa pendiente.

## Verificación
`npm run build`: correcto, 66 páginas estáticas. Comprobación local de 66 URLs del sitemap: canonical, alternativas recíprocas, idioma, metadatos sociales, robots y ausencia de CSS de fuentes bloqueante correctos. La prueba de rendimiento posterior al despliegue y la confirmación en Search Console quedan pendientes del propietario.

## Progreso
Medición proporcionada: Lighthouse móvil 98, FCP/LCP 1,8 s, TBT 0 ms, CLS 0,013. Es una prueba de laboratorio, no evidencia de indexación ni datos de campo.

## Siguiente paso
Publicar con autorización del propietario, verificar la propiedad en Search Console, enviar el sitemap y consultar la inspección de URLs. Repetir Lighthouse tras publicar.
