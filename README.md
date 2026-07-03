# Agropecuaria Multiagro — Sitio Web

Sitio catálogo institucional para Agropecuaria Multiagro (San Gabriel, Carchi, Ecuador).

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Tests

```bash
npm test
```

## Agregar un producto nuevo

Crear un archivo `.yaml` en `src/content/productos/` con este formato:

```yaml
nombre: Nombre del producto
linea: agroquimicos # agroquimicos | fertilizantes | salud-animal | semillas
imagen: /images/productos/placeholder.svg
descripcion: Descripción corta del producto.
```

No requiere tocar código — la página de Productos toma automáticamente todos los archivos de esa carpeta.

## Pendiente antes de publicar

- Reemplazar el catálogo de productos placeholder por el catálogo real (nombres, descripciones y fotos)
- Reemplazar el wordmark de texto del header/footer por el logo oficial cuando el cliente lo entregue
- Revisar y ajustar el texto de la página Nosotros (misión/visión) con el cliente
- Optimizar `public/images/fachada-local.png` (comprimir/redimensionar, usar `astro:assets` con `width`/`height` explícitos)
- Actualizar dependencias (`npm audit fix`) antes de publicar — Astro 4.16.x tiene vulnerabilidades conocidas en su cadena de dependencias (bajo riesgo real en este sitio estático sin servidor, pero conviene resolverlas)
