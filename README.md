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

## Admin para el cliente

El panel de administración queda en `/admin`.

Está preparado con Decap CMS para que el cliente pueda crear productos, subir fotos y editar
descripciones sin tocar código. Para usarlo en producción hay que activar Identity + Git Gateway
en Netlify y dar acceso al correo del cliente.

Ver instrucciones en `docs/admin.md`.

## Agregar un producto nuevo

La forma recomendada es usar el script:

```bash
npm run producto:nuevo -- \
  --nombre="Nombre del producto" \
  --linea=agroquimicos \
  --descripcion="Descripción corta del producto." \
  --imagen="/ruta/a/la/foto.jpg" \
  --marca="Marca" \
  --presentacion="1 litro" \
  --uso="Cultivo"
```

El script copia la imagen a `public/images/productos/reales/` y crea el YAML en
`src/content/productos/`.

También puedes crear un archivo `.yaml` manualmente con este formato:

```yaml
nombre: Nombre del producto
linea: agroquimicos # agroquimicos | fertilizantes | salud-animal | semillas
imagen: /images/productos/reales/nombre-del-producto.jpg
descripcion: Descripción corta del producto.
marca: Marca opcional
presentacion: Presentación opcional
uso: Uso opcional
destacado: true
```

No requiere tocar código — la página de Productos toma automáticamente todos los archivos de esa carpeta.

Imágenes temporales disponibles por línea:

- `/images/productos/agroquimicos.svg`
- `/images/productos/fertilizantes.svg`
- `/images/productos/salud-animal.svg`
- `/images/productos/semillas.svg`

Ver más detalles en `docs/productos.md`.

## Pendiente antes de publicar

- Reemplazar el catálogo de productos de ejemplo por el catálogo real (nombres, descripciones y fotos)
- Reemplazar el wordmark de texto del header/footer por el logo oficial cuando el cliente lo entregue
- Revisar y ajustar el texto de la página Nosotros (misión/visión) con el cliente
- Reemplazar `public/images/fachada-local.jpg` por una foto final optimizada si el cliente entrega una versión mejor
- Actualizar dependencias (`npm audit fix`) antes de publicar — Astro 4.16.x tiene vulnerabilidades conocidas en su cadena de dependencias (bajo riesgo real en este sitio estático sin servidor, pero conviene resolverlas)
