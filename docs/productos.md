# Carga de productos

Los productos viven como archivos YAML en `src/content/productos/`.
Las fotos reales deben quedar en `public/images/productos/reales/`.

## Crear producto con foto real

```bash
npm run producto:nuevo -- \
  --nombre="Nombre del producto" \
  --linea=agroquimicos \
  --descripcion="Descripcion corta para la tarjeta." \
  --imagen="/ruta/a/la/foto.jpg" \
  --marca="Marca" \
  --presentacion="1 litro" \
  --uso="Cultivo"
```

Líneas válidas:

- `agroquimicos`
- `fertilizantes`
- `salud-animal`
- `semillas`

Campos opcionales:

- `marca`
- `presentacion`
- `uso`
- `destacado=true`

## Recomendaciones para fotos

- Usar JPG, PNG o WebP.
- Preferir fondo claro y producto centrado.
- Evitar fotos borrosas o con mucho texto pequeño.
- Tamaño recomendado: mínimo 800 px de ancho.

## Editar manualmente

Formato de ejemplo:

```yaml
nombre: "Producto ejemplo"
linea: "fertilizantes"
imagen: "/images/productos/reales/producto-ejemplo.jpg"
descripcion: "Descripcion corta."
marca: "Marca"
presentacion: "1 kg"
uso: "Cultivo"
destacado: true
```
