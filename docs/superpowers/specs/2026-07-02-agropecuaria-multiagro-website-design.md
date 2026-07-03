# Diseño: Sitio web Agropecuaria Multiagro

**Fecha:** 2026-07-02
**Estado:** Aprobado

## Contexto

Agropecuaria Multiagro es un negocio de distribución de agroquímicos e insumos agropecuarios ubicado en San Gabriel, provincia del Carchi, Ecuador (una sola ubicación física). Necesita un sitio web institucional/catálogo que presente sus líneas de productos y facilite el contacto, sin venta online.

Referencia de estilo consultada: [ecuaquimica.com.ec](https://ecuaquimica.com.ec) — sitio de distribución agro/salud animal con estructura de catálogo por divisiones, sin precios visibles, contacto por WhatsApp.

## Objetivo

Catálogo institucional (sin venta online ni carrito) que muestre las líneas de producto de la empresa, información institucional y datos de contacto, orientado tanto a agricultores/ganaderos individuales como a distribuidores/revendedores.

## Líneas de producto

1. Agroquímicos (fungicidas, herbicidas, insecticidas)
2. Fertilizantes y nutrición vegetal
3. Salud/nutrición animal
4. Semillas e insumos agrícolas

## Arquitectura y stack

- **Astro** — generación estática, buen SEO, apto para sitio de contenido sin necesidad de backend.
- **Tailwind CSS** — consistencia con los demás proyectos del usuario (Offset, Mario Oña Perdomo).
- Sin backend ni base de datos. Todo el contenido vive como archivos en el repositorio.
- Deploy como sitio estático (proveedor a definir en fase de implementación).

## Estructura del sitio

Navegación de 4 secciones en el header:

1. **Inicio** — hero con foto real del local, 4 tarjetas de líneas de negocio (Agroquímicos, Fertilizantes, Salud Animal, Semillas), resumen institucional, CTA a WhatsApp/Contacto.
2. **Nosotros** — historia, misión/visión, ubicación en San Gabriel, Carchi.
3. **Productos** — página única con tabs tipo "pills" (mismo patrón de interacción usado en el proyecto Offset) para alternar entre las 4 líneas. Cada tab muestra una grilla de tarjetas de producto (foto, nombre, descripción corta). **No** hay páginas de detalle individuales por producto — decisión explícita para mantener el alcance simple, dado que el objetivo es informativo y la conversión ocurre por WhatsApp/teléfono.
4. **Contacto** — dirección, mapa (Google Maps embed), teléfono, WhatsApp, horario de atención. Sin formulario de contacto complejo: botón directo a WhatsApp como mecanismo principal de conversión.

## Modelo de datos de productos

Los productos se definen como archivos de contenido (Astro Content Collections, formato YAML o Markdown con frontmatter) en `src/content/productos/`, uno por producto, con los campos:

- `nombre`
- `linea` (una de las 4 categorías)
- `imagen`
- `descripcion` (texto corto)

Agregar o editar un producto es agregar/editar un archivo — no requiere tocar código de la página. La página de Productos filtra y agrupa por `linea` para alimentar las tabs.

## Dirección visual

Basada en el logo real del negocio (hoja verde, texto "Multi" en tono oscuro + "Agro" en verde) y en la fachada real del local (paredes crema, marcos de puertas/ventanas verdes):

- **Verde** (tomado del logo) como color primario
- **Blanco** como fondo principal
- **Crema/tierra** (tomado de la fachada) como acento cálido para secciones alternadas
- Fotografías reales del local; fotos de producto cuando estén disponibles

La paleta exacta, tipografías y estilo visual definitivo se definen en la fase de implementación usando el skill `ui-ux-pro-max` (dominio `web-interface`, stack Astro) antes de escribir código de UI.

## Fuera de alcance (explícitamente excluido)

- Venta online / carrito de compras / checkout
- Precios visibles en el catálogo
- Páginas de detalle individuales por producto
- Múltiples sucursales (el negocio tiene una sola ubicación)
- Sistema de login/cuentas de usuario
- Formulario de contacto con backend (se usa WhatsApp como canal directo)

## Verificación

Al ser un sitio estático sin lógica de negocio compleja, la verificación consiste en:

- Build sin errores (`astro build`)
- Revisión responsive en mobile y desktop
- Verificación de enlaces (WhatsApp, mapa, navegación interna)
- Contraste de colores accesible (paleta verde/blanco/crema)
