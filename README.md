# Portafolio de G&M

Sitio web del portafolio de G&M Consultoría Informática, dedicado a presentar sus soluciones de software y datos.
Reúne proyectos desarrollados por la empresa, colaboraciones en plataformas existentes y muestras de capacidades tecnológicas.
Cada proyecto incluye una descripción, sus tecnologías y un recorrido o detalle cuando está disponible.

## Desarrollo local

Instala las dependencias con `npm ci` y ejecuta `npm run dev`.
Abre `http://localhost:4173/mg-portafolio/` en el navegador.

## SEO e indexación

La compilación genera páginas estáticas en español (Perú y Argentina) e inglés, con URL canónica propia, alternativas `hreflang`, metadatos sociales y un sitemap. Las rutas originales siguen disponibles; el selector de idioma navega a la URL correspondiente.

### Verificar en Google Search Console

1. Añade la propiedad de prefijo de URL `https://itsasy.github.io/mg-portafolio/` en [Search Console](https://search.google.com/search-console/).
2. Selecciona la verificación mediante etiqueta HTML. Copia únicamente el valor `content` que Google proporciona y guárdalo como variable de repositorio de GitHub Actions `PUBLIC_GOOGLE_SITE_VERIFICATION` en **Settings → Secrets and variables → Actions → Variables**.
3. Publica de nuevo el sitio y confirma la propiedad en Search Console. La etiqueta se añade al compilar solo si la variable tiene valor.
4. En **Sitemaps**, envía `https://itsasy.github.io/mg-portafolio/sitemap.xml`. Comprueba que Google lo pueda leer.
5. En **Inspección de URLs**, revisa la portada y una ficha por idioma. Si corresponde, solicita indexación y vuelve a consultar el estado. Enviar un sitemap o solicitar indexación no garantiza que Google indexe una URL.

El archivo `robots.txt` del proyecto está disponible bajo `/mg-portafolio/`, pero los rastreadores aplican el archivo del origen `https://itsasy.github.io/robots.txt`. Para controlar esas reglas se necesita administrar el sitio raíz del usuario, no solo este repositorio. El sitemap puede enviarse directamente en Search Console.

## Rendimiento

Las fuentes externas se solicitan después de la carga inicial para no bloquear el primer renderizado; se conserva una alternativa para navegadores sin JavaScript. El navegador utiliza fuentes de respaldo mientras se descargan. GitHub Pages controla las cabeceras de caché: este proyecto no puede ampliar su TTL desde Astro.

Para comparar cambios, ejecuta Lighthouse en la misma configuración móvil y red, antes y después de publicar. La medición aportada fue 98/100, FCP y LCP de 1,8 s, TBT de 0 ms y CLS de 0,013; son datos de laboratorio, no una garantía futura. Consulta **Core Web Vitals** en Search Console o PageSpeed Insights para datos reales de usuarios cuando haya suficiente información. INP no se confirma con TBT.
