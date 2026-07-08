# Admin de productos

El sitio incluye un panel en `/admin` para que el cliente cree y edite productos sin tocar codigo.

## Que puede editar

- Nombre del producto
- Linea del producto
- Foto real del producto
- Descripcion
- Marca
- Presentacion
- Uso
- Estado de disponibilidad
- Beneficios rapidos
- Orden de aparicion en el catalogo
- Si aparece como destacado

Los productos se guardan como YAML en `src/content/productos/` y las imagenes en
`public/images/productos/reales/`.

## Publicarlo para el cliente

La configuracion actual usa Decap CMS con `git-gateway`, pensado para Netlify.

Pasos en Netlify:

1. Conectar este repositorio al sitio de Netlify.
2. Activar Identity.
3. Activar Git Gateway.
4. Invitar al correo del cliente desde Identity.
5. El cliente entra a `https://tu-dominio/admin/`.

Cuando el cliente guarda un producto, Decap CMS crea un cambio en el repositorio.
Netlify vuelve a compilar el sitio y el producto queda publicado.

## Recomendaciones para cargar productos

- Usa nombres cortos y claros, maximo 80 caracteres.
- La descripcion debe explicar el producto en una frase breve.
- Sube una foto clara del envase o una imagen representativa.
- Usa `Estado de disponibilidad` para evitar prometer stock si debe confirmarse.
- Agrega 2 o 3 beneficios rapidos; ayudan a que la tarjeta sea mas util.
- Usa `Orden en catalogo` solo para priorizar productos importantes.
- Marca `Destacado` en productos que conviene mostrar primero dentro de cada linea.

## Probar en local

El admin incluye `local_backend: true`, pero para guardar localmente se necesita un
servidor de backend local compatible con Decap. Para desarrollo rapido, seguir usando:

```bash
npm run producto:nuevo -- --help
```

## Importante

Este admin no es una base de datos. Es un CMS git-based: guarda archivos en el
repositorio. Para un catalogo institucional es suficiente y mantiene el sitio estatico.
