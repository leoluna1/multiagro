# Sitio Web Agropecuaria Multiagro Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir el sitio web catálogo institucional de Agropecuaria Multiagro (San Gabriel, Carchi, Ecuador) con Astro + Tailwind, mostrando las 4 líneas de producto del negocio y facilitando el contacto por WhatsApp, sin venta online.

**Architecture:** Sitio 100% estático generado con Astro. El catálogo de productos vive como Astro Content Collection (archivos YAML validados por schema Zod). Una función pura (`agruparPorLinea`) agrupa y ordena productos por línea — es la única lógica no trivial del proyecto y se desarrolla con TDD. El resto del sitio son componentes/páginas Astro sin estado en cliente, salvo un pequeño script vanilla JS para las tabs de la página de Productos. La verificación de páginas puramente de markup se hace vía build + revisión visual manual (no se agregan tests de UI automatizados: para un sitio de 4 páginas sin lógica de negocio en la interfaz, un framework de test de componentes sería sobre-ingeniería — YAGNI).

**Tech Stack:** Astro 4.x, @astrojs/tailwind, Tailwind CSS 3.x, Vitest (para la única lógica pura del proyecto).

**Datos reales confirmados con el cliente:**
- Nombre: Agropecuaria Multiagro
- Ubicación: San Gabriel, Carchi, Ecuador — H5V9+25F, Esquina, 040207 (Plus Code de Google Maps, ficha verificada: 5.0★, 5 reseñas)
- Teléfono fijo: (06) 227-0146
- WhatsApp: 0996433530 → formato internacional `593996433530`
- Horario (según ficha de Google Maps, confirmado por el cliente como la fuente correcta):
  - Lunes a viernes: 6:30 a. m. – 7:30 p. m.
  - Sábado: 7:00 a. m. – 7:00 p. m.
  - Domingo: 8:30 a. m. – 6:30 p. m.
- Logo: no existe archivo aislado del logo (solo aparece en fotos del local). Se usa un wordmark tipográfico ("Multi" + "Agro" en los colores de marca) hasta que el cliente entregue el archivo de logo oficial — reemplazable en un solo lugar (`Header.astro`, `Footer.astro`).
- Foto real del local ya copiada al proyecto: `public/images/fachada-local.jpg`
- Productos: el cliente aún no entregó catálogo real con fotos. Se siembran 2 productos de ejemplo por línea (8 en total) con nombres genéricos representativos y una imagen placeholder (`public/images/productos/placeholder.svg`) que dice "Foto próximamente". Este contenido está pensado para ser reemplazado por el catálogo real antes del lanzamiento — la Content Collection ya soporta agregar/editar productos solo con archivos, sin tocar código.

**Sistema de diseño (definido con `ui-ux-pro-max`, dominio `web-interface`, stack Astro/Tailwind):**

| Token | Valor | Uso |
|---|---|---|
| `primary` | `#15803D` | Verde principal (headers, botones, nav activo) |
| `primary-light` | `#22C55E` | Verde secundario (hovers, acentos) |
| `primary-dark` | `#14532D` | Texto sobre fondos claros, headings |
| `accent` | `#A16207` | Dorado tierra (CTA secundarios, detalles) |
| `cream` | `#F0FDF4` | Fondo de secciones alternadas |
| `border` | `#BBF7D0` | Bordes sutiles |
| Heading font | `Lexend` | Títulos — legible, accesible |
| Body font | `Source Sans 3` | Cuerpo de texto |

Paleta ajustada para contraste WCAG AA. Estilo general: limpio/institucional (grid claro, esquinas suavemente redondeadas), sin las tendencias "cyberpunk" que la búsqueda inicial sugirió por error de keyword-matching — se usó una búsqueda de tipografía separada para corregirlo.

---

## Estructura de archivos

```
multiagro/
├── package.json
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── src/
│   ├── env.d.ts
│   ├── content/
│   │   ├── config.ts
│   │   └── productos/          (8 archivos .yaml, uno por producto)
│   ├── data/
│   │   ├── negocio.ts          (datos reales de contacto/horario)
│   │   └── lineas.ts           (las 4 líneas de negocio)
│   ├── lib/
│   │   └── productos.ts        (agruparPorLinea — única lógica con test)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── WhatsAppButton.astro
│   │   ├── LineCard.astro
│   │   ├── ProductCard.astro
│   │   └── ProductTabs.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── nosotros.astro
│   │   ├── productos.astro
│   │   └── contacto.astro
│   └── styles/
│       └── global.css
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── fachada-local.jpg   (ya copiada)
│       └── productos/
│           └── placeholder.svg
└── tests/
    └── lib/
        └── productos.test.ts
```

---

### Task 1: Scaffold del proyecto Astro + Tailwind

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `src/pages/index.astro` (placeholder temporal, se reemplaza en Task 8)

- [ ] **Step 1: Crear `package.json`**

```json
{
  "name": "agropecuaria-multiagro",
  "type": "module",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "test": "vitest run"
  },
  "dependencies": {
    "astro": "^4.16.0",
    "@astrojs/tailwind": "^5.1.0",
    "tailwindcss": "^3.4.13"
  },
  "devDependencies": {
    "vitest": "^2.1.1"
  }
}
```

- [ ] **Step 2: Instalar dependencias**

Run: `npm install`
Expected: instala sin errores, crea `package-lock.json` y `node_modules/`

- [ ] **Step 3: Crear `astro.config.mjs`**

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://agropecuariamultiagro.com',
  integrations: [tailwind()],
});
```

- [ ] **Step 4: Crear `tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 5: Crear `src/env.d.ts`**

```ts
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
```

- [ ] **Step 6: Crear placeholder temporal `src/pages/index.astro`**

```astro
---
---
<html lang="es">
  <body>
    <h1>Agropecuaria Multiagro</h1>
    <p>Sitio en construcción.</p>
  </body>
</html>
```

- [ ] **Step 7: Verificar que el servidor de desarrollo levanta**

Run: `npm run dev`
Expected: servidor en `http://localhost:4321`, la página placeholder carga sin errores en consola. Detener el servidor (Ctrl+C) antes de continuar.

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/env.d.ts src/pages/index.astro .gitignore
git commit -m "Scaffold proyecto Astro con Tailwind"
```

Nota: si `.gitignore` no existe todavía, crearlo primero con `node_modules/`, `dist/`, `.astro/` antes del `git add`.

---

### Task 2: Sistema de diseño (Tailwind theme + tipografía)

**Files:**
- Create: `tailwind.config.mjs`
- Create: `src/styles/global.css`
- Modify: `src/pages/index.astro:1-9` (importar global.css para verificar que carga)

- [ ] **Step 1: Crear `.gitignore` (si no existe)**

```
node_modules/
dist/
.astro/
```

- [ ] **Step 2: Crear `tailwind.config.mjs` con los tokens definidos**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#15803D',
          light: '#22C55E',
          dark: '#14532D',
        },
        accent: '#A16207',
        cream: '#F0FDF4',
        borderlight: '#BBF7D0',
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 3: Crear `src/styles/global.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply font-body text-slate-700 bg-white;
}

h1, h2, h3, h4 {
  @apply font-heading text-primary-dark;
}

a {
  @apply cursor-pointer;
}
```

- [ ] **Step 4: Importar el CSS global en el placeholder para verificar que compila**

En `src/pages/index.astro`, agregar como primera línea del frontmatter:

```astro
---
import '../styles/global.css';
---
```

- [ ] **Step 5: Verificar visualmente**

Run: `npm run dev`
Expected: abrir `http://localhost:4321`, el texto "Agropecuaria Multiagro" se ve en la fuente Lexend (verificar en DevTools > Elements > Computed > font-family). Sin errores en consola. Detener el servidor.

- [ ] **Step 6: Commit**

```bash
git add .gitignore tailwind.config.mjs src/styles/global.css src/pages/index.astro
git commit -m "Configurar sistema de diseño: paleta verde/crema y tipografía Lexend + Source Sans 3"
```

---

### Task 3: Datos del negocio y líneas de producto

**Files:**
- Create: `src/data/negocio.ts`
- Create: `src/data/lineas.ts`

- [ ] **Step 1: Crear `src/data/lineas.ts`**

```ts
export interface Linea {
  id: 'agroquimicos' | 'fertilizantes' | 'salud-animal' | 'semillas';
  label: string;
  descripcion: string;
}

export const LINEAS: Linea[] = [
  {
    id: 'agroquimicos',
    label: 'Agroquímicos',
    descripcion: 'Fungicidas, herbicidas e insecticidas para la protección de cultivos.',
  },
  {
    id: 'fertilizantes',
    label: 'Fertilizantes y Nutrición Vegetal',
    descripcion: 'Abonos foliares y edáficos para el desarrollo óptimo de los cultivos.',
  },
  {
    id: 'salud-animal',
    label: 'Salud Animal',
    descripcion: 'Productos de nutrición y sanidad para ganado y animales de granja.',
  },
  {
    id: 'semillas',
    label: 'Semillas e Insumos',
    descripcion: 'Semillas certificadas e insumos agrícolas para la siembra.',
  },
];
```

- [ ] **Step 2: Crear `src/data/negocio.ts`**

```ts
export const NEGOCIO = {
  nombre: 'Agropecuaria Multiagro',
  ciudad: 'San Gabriel',
  provincia: 'Carchi',
  direccion: 'H5V9+25F, Esquina, San Gabriel, Carchi',
  telefonoFijo: '(06) 227-0146',
  whatsapp: '593996433530',
  whatsappDisplay: '099 643 3530',
  whatsappMensaje: 'Hola, quisiera cotizar productos de Agropecuaria Multiagro.',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=H5V9%2B25F+San+Gabriel+Ecuador&output=embed',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=H5V9%2B25F+San+Gabriel+Ecuador',
  calificacionGoogle: { valor: 5.0, resenas: 5 },
  horario: [
    { dia: 'Lunes', horas: '6:30 a. m. – 7:30 p. m.' },
    { dia: 'Martes', horas: '6:30 a. m. – 7:30 p. m.' },
    { dia: 'Miércoles', horas: '6:30 a. m. – 7:30 p. m.' },
    { dia: 'Jueves', horas: '6:30 a. m. – 7:30 p. m.' },
    { dia: 'Viernes', horas: '6:30 a. m. – 7:30 p. m.' },
    { dia: 'Sábado', horas: '7:00 a. m. – 7:00 p. m.' },
    { dia: 'Domingo', horas: '8:30 a. m. – 6:30 p. m.' },
  ],
} as const;

export function urlWhatsApp(mensaje: string = NEGOCIO.whatsappMensaje): string {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/data/negocio.ts src/data/lineas.ts
git commit -m "Agregar datos reales de contacto y líneas de negocio"
```

---

### Task 4: Content Collection de productos (schema)

**Files:**
- Create: `src/content/config.ts`

- [ ] **Step 1: Crear `src/content/config.ts`**

```ts
import { defineCollection, z } from 'astro:content';

const productos = defineCollection({
  type: 'data',
  schema: z.object({
    nombre: z.string(),
    linea: z.enum(['agroquimicos', 'fertilizantes', 'salud-animal', 'semillas']),
    imagen: z.string(),
    descripcion: z.string(),
  }),
});

export const collections = { productos };
```

- [ ] **Step 2: Commit**

```bash
git add src/content/config.ts
git commit -m "Definir schema de Content Collection para productos"
```

(El schema se valida en Task 6, cuando existan archivos de contenido reales para chequear contra él vía `npm run build`.)

---

### Task 5: Lógica de agrupación de productos (TDD)

**Files:**
- Create: `src/lib/productos.ts`
- Test: `tests/lib/productos.test.ts`

- [ ] **Step 1: Instalar Vitest (si no quedó instalado en Task 1)**

Run: `npm install`
Expected: `vitest` ya está en `devDependencies` desde Task 1, este paso solo confirma que `node_modules/.bin/vitest` existe.

- [ ] **Step 2: Escribir el test que falla**

Crear `tests/lib/productos.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { agruparPorLinea } from '../../src/lib/productos';

describe('agruparPorLinea', () => {
  it('agrupa productos por línea y los ordena alfabéticamente', () => {
    const productos = [
      { nombre: 'Zeta Fungicida', linea: 'agroquimicos' as const, imagen: '/a.svg', descripcion: 'x' },
      { nombre: 'Alfa Fungicida', linea: 'agroquimicos' as const, imagen: '/b.svg', descripcion: 'y' },
      { nombre: 'Fertilizante NPK', linea: 'fertilizantes' as const, imagen: '/c.svg', descripcion: 'z' },
    ];

    const resultado = agruparPorLinea(productos);
    const agroquimicos = resultado.find((l) => l.id === 'agroquimicos')!;

    expect(agroquimicos.productos.map((p) => p.nombre)).toEqual([
      'Alfa Fungicida',
      'Zeta Fungicida',
    ]);
  });

  it('devuelve un array de productos vacío para líneas sin productos', () => {
    const resultado = agruparPorLinea([]);
    resultado.forEach((linea) => {
      expect(linea.productos).toEqual([]);
    });
  });

  it('incluye las 4 líneas de negocio en orden fijo', () => {
    const resultado = agruparPorLinea([]);
    expect(resultado.map((l) => l.id)).toEqual([
      'agroquimicos',
      'fertilizantes',
      'salud-animal',
      'semillas',
    ]);
  });
});
```

- [ ] **Step 3: Ejecutar el test y verificar que falla**

Run: `npx vitest run`
Expected: FAIL — `Cannot find module '../../src/lib/productos'`

- [ ] **Step 4: Implementar `src/lib/productos.ts`**

```ts
import { LINEAS, type Linea } from '../data/lineas';

export interface ProductoData {
  nombre: string;
  linea: Linea['id'];
  imagen: string;
  descripcion: string;
}

export interface LineaConProductos extends Linea {
  productos: ProductoData[];
}

export function agruparPorLinea(productos: ProductoData[]): LineaConProductos[] {
  return LINEAS.map((linea) => ({
    ...linea,
    productos: productos
      .filter((p) => p.linea === linea.id)
      .sort((a, b) => a.nombre.localeCompare(b.nombre)),
  }));
}
```

- [ ] **Step 5: Ejecutar el test y verificar que pasa**

Run: `npx vitest run`
Expected: PASS — 3 tests passed

- [ ] **Step 6: Commit**

```bash
git add src/lib/productos.ts tests/lib/productos.test.ts
git commit -m "Agregar agruparPorLinea con TDD"
```

---

### Task 6: Sembrar contenido de productos (placeholder)

**Files:**
- Create: `public/images/productos/placeholder.svg`
- Create: `src/content/productos/fungicida-sistemico.yaml`
- Create: `src/content/productos/herbicida-selectivo.yaml`
- Create: `src/content/productos/fertilizante-foliar-npk.yaml`
- Create: `src/content/productos/abono-edafico.yaml`
- Create: `src/content/productos/balanceado-bovinos.yaml`
- Create: `src/content/productos/antiparasitario-ganado.yaml`
- Create: `src/content/productos/semilla-maiz-certificada.yaml`
- Create: `src/content/productos/semilla-pasto.yaml`

- [ ] **Step 1: Crear imagen placeholder**

Crear `public/images/productos/placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#F0FDF4"/>
  <path d="M200 60c-50 0-90 60-90 120 0 40 30 70 90 70s90-30 90-70c0-60-40-120-90-120z" fill="#22C55E"/>
  <path d="M200 60v190" stroke="#15803D" stroke-width="6"/>
  <text x="200" y="270" font-family="sans-serif" font-size="16" fill="#14532D" text-anchor="middle">Foto próximamente</text>
</svg>
```

- [ ] **Step 2: Crear los 8 archivos de contenido**

`src/content/productos/fungicida-sistemico.yaml`:
```yaml
nombre: Fungicida Sistémico
linea: agroquimicos
imagen: /images/productos/placeholder.svg
descripcion: Control preventivo y curativo de enfermedades fungosas en cultivos.
```

`src/content/productos/herbicida-selectivo.yaml`:
```yaml
nombre: Herbicida Selectivo
linea: agroquimicos
imagen: /images/productos/placeholder.svg
descripcion: Control de malezas de hoja ancha sin afectar el cultivo.
```

`src/content/productos/fertilizante-foliar-npk.yaml`:
```yaml
nombre: Fertilizante Foliar NPK
linea: fertilizantes
imagen: /images/productos/placeholder.svg
descripcion: Nutrición balanceada de nitrógeno, fósforo y potasio para aplicación foliar.
```

`src/content/productos/abono-edafico.yaml`:
```yaml
nombre: Abono Edáfico
linea: fertilizantes
imagen: /images/productos/placeholder.svg
descripcion: Fertilizante de aplicación al suelo para nutrición de raíz.
```

`src/content/productos/balanceado-bovinos.yaml`:
```yaml
nombre: Balanceado para Bovinos
linea: salud-animal
imagen: /images/productos/placeholder.svg
descripcion: Suplemento nutricional para ganado bovino de leche y engorde.
```

`src/content/productos/antiparasitario-ganado.yaml`:
```yaml
nombre: Antiparasitario para Ganado
linea: salud-animal
imagen: /images/productos/placeholder.svg
descripcion: Control de parásitos internos y externos en ganado.
```

`src/content/productos/semilla-maiz-certificada.yaml`:
```yaml
nombre: Semilla de Maíz Certificada
linea: semillas
imagen: /images/productos/placeholder.svg
descripcion: Semilla certificada de alto rendimiento para siembra.
```

`src/content/productos/semilla-pasto.yaml`:
```yaml
nombre: Semilla de Pasto
linea: semillas
imagen: /images/productos/placeholder.svg
descripcion: Semilla para renovación y establecimiento de potreros.
```

- [ ] **Step 3: Verificar que el schema valida el contenido**

Run: `npm run build`
Expected: build exitoso, sin errores de validación de Zod sobre los archivos de `src/content/productos/`. (La página seguirá siendo el placeholder de Task 1, eso es esperado en este punto.)

- [ ] **Step 4: Commit**

```bash
git add public/images/productos/placeholder.svg src/content/productos/
git commit -m "Sembrar 8 productos de ejemplo (2 por línea) con imagen placeholder"
```

---

### Task 7: Layout base, Header, Footer y botón de WhatsApp

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/Header.astro`
- Create: `src/components/Footer.astro`
- Create: `src/components/WhatsAppButton.astro`
- Create: `public/favicon.svg`

- [ ] **Step 1: Crear `public/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="6" fill="#15803D"/>
  <path d="M16 6c-6 0-10 7-10 13 0 4 3 7 10 7s10-3 10-7c0-6-4-13-10-13z" fill="#F0FDF4"/>
</svg>
```

- [ ] **Step 2: Crear `src/components/WhatsAppButton.astro`**

```astro
---
import { urlWhatsApp } from '../data/negocio';

interface Props {
  label?: string;
  class?: string;
}

const { label = 'Escríbenos por WhatsApp', class: className = '' } = Astro.props;
---
<a
  href={urlWhatsApp()}
  target="_blank"
  rel="noopener noreferrer"
  class={`inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-white font-heading font-medium hover:bg-primary-dark transition-colors duration-200 cursor-pointer ${className}`}
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.09-1.33A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.62 0-3.14-.44-4.44-1.2l-.32-.19-3.02.79.8-2.95-.2-.31A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.36-5.86c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.17-.7-.62-1.18-1.39-1.32-1.63-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/>
  </svg>
  <span>{label}</span>
</a>
```

- [ ] **Step 3: Crear `src/components/Header.astro`**

```astro
---
const enlaces = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/productos', label: 'Productos' },
  { href: '/contacto', label: 'Contacto' },
];
const rutaActual = Astro.url.pathname;
---
<header class="border-b border-borderlight bg-white sticky top-0 z-50">
  <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
    <a href="/" class="font-heading font-bold text-xl cursor-pointer">
      <span class="text-primary-dark">Multi</span><span class="text-primary">Agro</span>
    </a>
    <nav class="flex items-center gap-1 overflow-x-auto">
      {enlaces.map((enlace) => (
        <a
          href={enlace.href}
          class={`px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
            rutaActual === enlace.href
              ? 'bg-primary text-white'
              : 'text-primary-dark hover:bg-cream'
          }`}
        >
          {enlace.label}
        </a>
      ))}
    </nav>
  </div>
</header>
```

- [ ] **Step 4: Crear `src/components/Footer.astro`**

```astro
---
import { NEGOCIO } from '../data/negocio';
const anioActual = new Date().getFullYear();
---
<footer class="bg-primary-dark text-white mt-16">
  <div class="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
    <div>
      <p class="font-heading font-bold text-lg mb-2">{NEGOCIO.nombre}</p>
      <p class="text-sm text-white/80">{NEGOCIO.direccion}</p>
      <p class="text-sm text-white/80">{NEGOCIO.ciudad}, {NEGOCIO.provincia}, Ecuador</p>
    </div>
    <div>
      <p class="font-heading font-medium mb-2">Contacto</p>
      <p class="text-sm text-white/80">Tel: {NEGOCIO.telefonoFijo}</p>
      <p class="text-sm text-white/80">WhatsApp: {NEGOCIO.whatsappDisplay}</p>
    </div>
    <div>
      <p class="font-heading font-medium mb-2">Horario</p>
      <ul class="text-sm text-white/80 space-y-1">
        {NEGOCIO.horario.map((h) => (
          <li>{h.dia}: {h.horas}</li>
        ))}
      </ul>
    </div>
  </div>
  <div class="border-t border-white/10 text-center text-xs text-white/60 py-4">
    © {anioActual} {NEGOCIO.nombre}. Todos los derechos reservados.
  </div>
</footer>
```

- [ ] **Step 5: Crear `src/layouts/BaseLayout.astro`**

```astro
---
import '../styles/global.css';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';

interface Props {
  title: string;
  description: string;
}

const { title, description } = Astro.props;
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title} | Agropecuaria Multiagro</title>
    <meta name="description" content={description} />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <Header />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

- [ ] **Step 6: Reemplazar el placeholder de `src/pages/index.astro` para usar el layout**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="Inicio" description="Agropecuaria Multiagro en San Gabriel, Carchi.">
  <p class="max-w-6xl mx-auto px-4 py-16">Sitio en construcción.</p>
</BaseLayout>
```

- [ ] **Step 7: Verificar visualmente**

Run: `npm run dev`
Expected: header con nav (Inicio resaltado), footer con datos reales de contacto y horario, sin errores en consola. Detener el servidor.

- [ ] **Step 8: Commit**

```bash
git add public/favicon.svg src/layouts/BaseLayout.astro src/components/Header.astro src/components/Footer.astro src/components/WhatsAppButton.astro src/pages/index.astro
git commit -m "Agregar layout base, header, footer y botón de WhatsApp"
```

---

### Task 8: Página de Inicio

**Files:**
- Create: `src/components/LineCard.astro`
- Modify: `src/pages/index.astro` (reemplazar contenido completo)

- [ ] **Step 1: Crear `src/components/LineCard.astro`**

```astro
---
interface Props {
  id: string;
  label: string;
  descripcion: string;
}
const { id, label, descripcion } = Astro.props;
---
<a
  href={`/productos#${id}`}
  class="block rounded-2xl border border-borderlight bg-white p-6 hover:shadow-lg hover:border-primary-light transition-all duration-200 cursor-pointer"
>
  <h3 class="font-heading font-semibold text-lg text-primary-dark mb-2">{label}</h3>
  <p class="text-sm text-slate-600">{descripcion}</p>
</a>
```

- [ ] **Step 2: Reemplazar `src/pages/index.astro`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import LineCard from '../components/LineCard.astro';
import WhatsAppButton from '../components/WhatsAppButton.astro';
import { LINEAS } from '../data/lineas';
import { NEGOCIO } from '../data/negocio';
---
<BaseLayout
  title="Inicio"
  description="Agropecuaria Multiagro: agroquímicos, fertilizantes, salud animal y semillas en San Gabriel, Carchi."
>
  <section class="relative">
    <img
      src="/images/fachada-local.jpg"
      alt="Fachada del local de Agropecuaria Multiagro en San Gabriel"
      class="w-full h-[360px] object-cover"
    />
    <div class="absolute inset-0 bg-primary-dark/60 flex items-center">
      <div class="max-w-6xl mx-auto px-4 text-white">
        <h1 class="font-heading font-bold text-3xl md:text-4xl mb-3">{NEGOCIO.nombre}</h1>
        <p class="text-lg max-w-xl mb-6">
          Insumos agropecuarios de confianza en San Gabriel, Carchi: agroquímicos, fertilizantes,
          salud animal y semillas.
        </p>
        <WhatsAppButton />
      </div>
    </div>
  </section>

  <section class="max-w-6xl mx-auto px-4 py-14">
    <div class="flex items-center gap-2 mb-8">
      <span class="text-accent font-heading font-semibold">
        {NEGOCIO.calificacionGoogle.valor.toFixed(1)}★
      </span>
      <span class="text-sm text-slate-600">
        ({NEGOCIO.calificacionGoogle.resenas} reseñas en Google)
      </span>
    </div>
    <h2 class="font-heading font-bold text-2xl mb-6">Nuestras líneas de producto</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {LINEAS.map((linea) => <LineCard {...linea} />)}
    </div>
  </section>

  <section class="bg-cream py-14">
    <div class="max-w-6xl mx-auto px-4 text-center">
      <h2 class="font-heading font-bold text-2xl mb-3">¿Necesitas asesoría o una cotización?</h2>
      <p class="text-slate-600 mb-6 max-w-xl mx-auto">
        Escríbenos por WhatsApp y te ayudamos a encontrar el producto adecuado para tu cultivo o
        tu ganado.
      </p>
      <WhatsAppButton />
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 3: Verificar visualmente**

Run: `npm run dev`
Expected: hero con foto real del local y overlay verde oscuro, 4 tarjetas de línea (cada una enlaza a `/productos#<id>`, aunque esa página no existe todavía — es esperado en este punto), sección de CTA con fondo crema. Responsive: probar en 375px y 1440px de ancho (DevTools). Detener el servidor.

- [ ] **Step 4: Commit**

```bash
git add src/components/LineCard.astro src/pages/index.astro
git commit -m "Construir página de Inicio con hero, líneas de producto y CTA"
```

---

### Task 9: Página Nosotros

**Files:**
- Create: `src/pages/nosotros.astro`

- [ ] **Step 1: Crear `src/pages/nosotros.astro`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import WhatsAppButton from '../components/WhatsAppButton.astro';
import { NEGOCIO } from '../data/negocio';
---
<BaseLayout
  title="Nosotros"
  description="Conoce a Agropecuaria Multiagro, distribuidor de insumos agropecuarios en San Gabriel, Carchi."
>
  <section class="max-w-4xl mx-auto px-4 py-14">
    <h1 class="font-heading font-bold text-3xl mb-6">Nosotros</h1>

    <p class="text-slate-700 mb-4">
      {NEGOCIO.nombre} es un almacén agropecuario ubicado en {NEGOCIO.ciudad}, provincia de{' '}
      {NEGOCIO.provincia}, dedicado a proveer a agricultores y ganaderos de la zona con productos
      confiables para el cuidado de sus cultivos y animales.
    </p>

    <p class="text-slate-700 mb-4">
      Atendemos tanto a productores individuales como a distribuidores, ofreciendo cuatro líneas
      de producto: agroquímicos, fertilizantes y nutrición vegetal, salud animal, y semillas e
      insumos agrícolas.
    </p>

    <div class="grid gap-6 sm:grid-cols-2 mt-10">
      <div class="rounded-2xl bg-cream p-6">
        <h2 class="font-heading font-semibold text-lg mb-2">Misión</h2>
        <p class="text-sm text-slate-700">
          Proveer insumos agropecuarios de calidad y asesoría cercana a los productores de San
          Gabriel y la región, contribuyendo a la productividad de sus cultivos y ganado.
        </p>
      </div>
      <div class="rounded-2xl bg-cream p-6">
        <h2 class="font-heading font-semibold text-lg mb-2">Visión</h2>
        <p class="text-sm text-slate-700">
          Ser el almacén agropecuario de referencia en la provincia del Carchi por la confianza y
          calidad de nuestra atención.
        </p>
      </div>
    </div>

    <div class="mt-10 text-center">
      <WhatsAppButton label="Conversemos por WhatsApp" />
    </div>
  </section>
</BaseLayout>
```

Nota de contenido: el texto institucional (misión/visión/historia) es un primer borrador razonable a partir de los datos confirmados (rubro, ubicación, público objetivo). El cliente debe revisarlo y ajustarlo antes de publicar — no son datos factuales inventados (como teléfono o dirección), sino copy de marketing estándar en cualquier sitio nuevo.

- [ ] **Step 2: Verificar visualmente**

Run: `npm run dev`
Expected: página `/nosotros` carga, nav resalta "Nosotros", contenido legible, responsive en 375px y 1440px. Detener el servidor.

- [ ] **Step 3: Commit**

```bash
git add src/pages/nosotros.astro
git commit -m "Agregar página Nosotros"
```

---

### Task 10: Página Productos (tabs por línea)

**Files:**
- Create: `src/components/ProductCard.astro`
- Create: `src/components/ProductTabs.astro`
- Create: `src/pages/productos.astro`

- [ ] **Step 1: Crear `src/components/ProductCard.astro`**

```astro
---
interface Props {
  nombre: string;
  imagen: string;
  descripcion: string;
}
const { nombre, imagen, descripcion } = Astro.props;
---
<div class="rounded-2xl border border-borderlight bg-white overflow-hidden">
  <img src={imagen} alt={nombre} class="w-full h-40 object-cover" loading="lazy" />
  <div class="p-4">
    <h3 class="font-heading font-semibold text-primary-dark mb-1">{nombre}</h3>
    <p class="text-sm text-slate-600">{descripcion}</p>
  </div>
</div>
```

- [ ] **Step 2: Crear `src/components/ProductTabs.astro`**

```astro
---
import ProductCard from './ProductCard.astro';
import type { LineaConProductos } from '../lib/productos';

interface Props {
  lineas: LineaConProductos[];
}
const { lineas } = Astro.props;
---
<div>
  <div role="tablist" class="flex gap-2 overflow-x-auto pb-2 mb-8" aria-label="Líneas de producto">
    {lineas.map((linea, i) => (
      <button
        type="button"
        role="tab"
        id={`tab-${linea.id}`}
        aria-controls={`panel-${linea.id}`}
        aria-selected={i === 0 ? 'true' : 'false'}
        data-tab-button={linea.id}
        class={`tab-button px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-colors duration-200 ${
          i === 0 ? 'bg-primary text-white' : 'bg-cream text-primary-dark hover:bg-borderlight'
        }`}
      >
        {linea.label}
      </button>
    ))}
  </div>

  {lineas.map((linea, i) => (
    <div
      id={`panel-${linea.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${linea.id}`}
      data-tab-panel={linea.id}
      class="tab-panel"
      hidden={i !== 0}
    >
      {linea.productos.length > 0 ? (
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {linea.productos.map((producto) => <ProductCard {...producto} />)}
        </div>
      ) : (
        <p class="text-slate-600">Próximamente agregaremos productos a esta línea.</p>
      )}
    </div>
  ))}
</div>

<script>
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-tab-button]');
  const paneles = document.querySelectorAll<HTMLDivElement>('[data-tab-panel]');

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const idLinea = boton.dataset.tabButton;

      botones.forEach((b) => {
        const activo = b.dataset.tabButton === idLinea;
        b.setAttribute('aria-selected', activo ? 'true' : 'false');
        b.classList.toggle('bg-primary', activo);
        b.classList.toggle('text-white', activo);
        b.classList.toggle('bg-cream', !activo);
        b.classList.toggle('text-primary-dark', !activo);
      });

      paneles.forEach((panel) => {
        panel.hidden = panel.dataset.tabPanel !== idLinea;
      });
    });
  });
</script>
```

- [ ] **Step 3: Crear `src/pages/productos.astro`**

```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';
import ProductTabs from '../components/ProductTabs.astro';
import { agruparPorLinea } from '../lib/productos';

const entradas = await getCollection('productos');
const productos = entradas.map((entrada) => entrada.data);
const lineas = agruparPorLinea(productos);
---
<BaseLayout
  title="Productos"
  description="Catálogo de agroquímicos, fertilizantes, salud animal y semillas de Agropecuaria Multiagro."
>
  <section class="max-w-6xl mx-auto px-4 py-14">
    <h1 class="font-heading font-bold text-3xl mb-2">Nuestros productos</h1>
    <p class="text-slate-600 mb-8">
      Consulta disponibilidad y precios directamente por WhatsApp.
    </p>
    <ProductTabs lineas={lineas} />
  </section>
</BaseLayout>
```

- [ ] **Step 4: Verificar comportamiento de las tabs en el navegador**

Run: `npm run dev`
Expected: abrir `http://localhost:4321/productos`, la primera tab ("Agroquímicos") está activa por defecto con 2 tarjetas de producto visibles. Al hacer clic en cada una de las otras 3 tabs, el panel correspondiente se muestra y los demás se ocultan (verificar visualmente las 4). Verificar que las tarjetas de Inicio (`/#linea-id` desde LineCard) llevan a la página de Productos correctamente. Detener el servidor.

- [ ] **Step 5: Commit**

```bash
git add src/components/ProductCard.astro src/components/ProductTabs.astro src/pages/productos.astro
git commit -m "Construir página de Productos con tabs por línea"
```

---

### Task 11: Página Contacto

**Files:**
- Create: `src/pages/contacto.astro`

- [ ] **Step 1: Crear `src/pages/contacto.astro`**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import WhatsAppButton from '../components/WhatsAppButton.astro';
import { NEGOCIO } from '../data/negocio';
---
<BaseLayout
  title="Contacto"
  description="Contacta a Agropecuaria Multiagro en San Gabriel, Carchi: dirección, teléfono, WhatsApp y horario."
>
  <section class="max-w-6xl mx-auto px-4 py-14 grid gap-10 lg:grid-cols-2">
    <div>
      <h1 class="font-heading font-bold text-3xl mb-6">Contacto</h1>

      <div class="space-y-4 mb-8">
        <div>
          <p class="font-heading font-semibold text-primary-dark">Dirección</p>
          <p class="text-slate-700">{NEGOCIO.direccion}</p>
          <p class="text-slate-700">{NEGOCIO.ciudad}, {NEGOCIO.provincia}, Ecuador</p>
          <a
            href={NEGOCIO.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            class="text-primary text-sm underline cursor-pointer"
          >
            Cómo llegar en Google Maps
          </a>
        </div>

        <div>
          <p class="font-heading font-semibold text-primary-dark">Teléfono</p>
          <p class="text-slate-700">{NEGOCIO.telefonoFijo}</p>
        </div>

        <div>
          <p class="font-heading font-semibold text-primary-dark">Horario de atención</p>
          <ul class="text-slate-700 text-sm space-y-1 mt-1">
            {NEGOCIO.horario.map((h) => (
              <li class="flex justify-between max-w-xs">
                <span>{h.dia}</span>
                <span>{h.horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <WhatsAppButton label={`Escribir a ${NEGOCIO.whatsappDisplay}`} />
    </div>

    <div class="rounded-2xl overflow-hidden border border-borderlight h-[360px] lg:h-auto">
      <iframe
        src={NEGOCIO.googleMapsEmbedUrl}
        class="w-full h-full"
        style="border:0;"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title={`Ubicación de ${NEGOCIO.nombre} en el mapa`}
      ></iframe>
    </div>
  </section>
</BaseLayout>
```

- [ ] **Step 2: Verificar visualmente**

Run: `npm run dev`
Expected: `/contacto` muestra dirección, teléfono, horario completo (7 días) y el mapa embebido carga la ubicación de San Gabriel. Botón de WhatsApp visible y funcional (abre `wa.me` con el mensaje predefinido). Responsive en 375px (mapa y texto se apilan) y 1440px (dos columnas). Detener el servidor.

- [ ] **Step 3: Commit**

```bash
git add src/pages/contacto.astro
git commit -m "Agregar página de Contacto con mapa y horario"
```

---

### Task 12: Verificación final y README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Build de producción**

Run: `npm run build`
Expected: build exitoso sin errores ni warnings de Astro/Tailwind, genera `dist/`

- [ ] **Step 2: Correr la suite de tests**

Run: `npm test`
Expected: 3 tests passed (de `tests/lib/productos.test.ts`)

- [ ] **Step 3: Revisión responsive manual**

Run: `npm run preview` y abrir `http://localhost:4321`
Expected: revisar las 4 páginas (Inicio, Nosotros, Productos, Contacto) en 375px, 768px, 1024px y 1440px de ancho (DevTools). Sin scroll horizontal en ninguna. Nav accesible en mobile (scroll horizontal de pills, sin overflow de página).

- [ ] **Step 4: Checklist de accesibilidad (de `ui-ux-pro-max`)**

Verificar manualmente:
- [ ] Contraste de texto mínimo 4.5:1 en todas las páginas (verde oscuro sobre blanco/crema y blanco sobre verde cumplen)
- [ ] Todas las imágenes tienen `alt` descriptivo (fachada, productos, favicon)
- [ ] Todos los elementos clickeables tienen `cursor-pointer`
- [ ] Los botones de tabs tienen `role`, `aria-selected` y `aria-controls` correctos
- [ ] El iframe del mapa tiene `title` descriptivo
- [ ] Navegación por teclado: Tab recorre header → contenido → footer en orden lógico en las 4 páginas

- [ ] **Step 5: Verificar enlaces**

Comprobar manualmente en el navegador:
- [ ] Los 4 enlaces del header llevan a la página correcta y resaltan el activo
- [ ] Las 4 `LineCard` de Inicio llevan a `/productos#<id>` y la tab correspondiente puede seleccionarse
- [ ] El botón de WhatsApp en Header/Inicio/Nosotros/Contacto abre `wa.me/593996433530` con el mensaje predefinido
- [ ] "Cómo llegar en Google Maps" en Contacto abre la ubicación correcta

- [ ] **Step 6: Crear `README.md`**

```markdown
# Agropecuaria Multiagro — Sitio Web

Sitio catálogo institucional para Agropecuaria Multiagro (San Gabriel, Carchi, Ecuador).

## Desarrollo

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build de producción

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Tests

\`\`\`bash
npm test
\`\`\`

## Agregar un producto nuevo

Crear un archivo `.yaml` en `src/content/productos/` con este formato:

\`\`\`yaml
nombre: Nombre del producto
linea: agroquimicos # agroquimicos | fertilizantes | salud-animal | semillas
imagen: /images/productos/placeholder.svg
descripcion: Descripción corta del producto.
\`\`\`

No requiere tocar código — la página de Productos toma automáticamente todos los archivos de esa carpeta.

## Pendiente antes de publicar

- Reemplazar el catálogo de productos placeholder por el catálogo real (nombres, descripciones y fotos)
- Reemplazar el wordmark de texto del header/footer por el logo oficial cuando el cliente lo entregue
- Revisar y ajustar el texto de la página Nosotros (misión/visión) con el cliente
```

- [ ] **Step 7: Commit final**

```bash
git add README.md
git commit -m "Agregar README con instrucciones de desarrollo y pendientes"
```
