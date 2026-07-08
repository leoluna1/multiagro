import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';

const lineas = new Set(['agroquimicos', 'fertilizantes', 'salud-animal', 'semillas']);
const extensionesPermitidas = new Set(['.avif', '.webp', '.png', '.jpg', '.jpeg', '.svg']);
const limites = {
  nombre: 80,
  descripcion: 220,
  marca: 80,
  presentacion: 80,
  uso: 120,
};
const args = Object.fromEntries(
  process.argv
    .slice(2)
    .map((arg) => {
      const [key, ...value] = arg.replace(/^--/, '').split('=');
      return [key, value.length > 0 ? value.join('=') : 'true'];
    })
    .filter(([key]) => key),
);

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function yamlString(value) {
  return `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function validarLongitud(key) {
  return !args[key] || String(args[key]).trim().length <= limites[key];
}

const required = ['nombre', 'linea', 'descripcion', 'imagen'];
const missing = required.filter((key) => !args[key]);
const camposMuyLargos = Object.keys(limites).filter((key) => !validarLongitud(key));

if (args.help || args.h) {
  console.log(
    [
      'Uso:',
      'node scripts/agregar-producto.mjs --nombre="Producto" --linea=agroquimicos --descripcion="Descripcion corta" --imagen="/ruta/foto.jpg"',
      '',
      'Lineas validas: agroquimicos, fertilizantes, salud-animal, semillas',
      '',
      'Opcionales: --marca="Marca" --presentacion="1 litro" --uso="Cultivo" --destacado=true',
    ]
      .join('\n'),
  );
  process.exit(0);
}

if (missing.length > 0 || !lineas.has(args.linea) || camposMuyLargos.length > 0) {
  console.error(
    [
      'Uso:',
      'node scripts/agregar-producto.mjs --nombre="Producto" --linea=agroquimicos --descripcion="Descripcion corta" --imagen="/ruta/foto.jpg"',
      '',
      'Lineas validas: agroquimicos, fertilizantes, salud-animal, semillas',
      missing.length > 0 ? `Faltan: ${missing.join(', ')}` : '',
      args.linea && !lineas.has(args.linea) ? `Linea invalida: ${args.linea}` : '',
      camposMuyLargos.length > 0 ? `Campos demasiado largos: ${camposMuyLargos.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  );
  process.exit(1);
}

const imageSource = resolve(args.imagen);
if (!existsSync(imageSource)) {
  console.error(`No existe la imagen: ${imageSource}`);
  process.exit(1);
}

const slug = slugify(args.nombre);
if (!slug) {
  console.error('El nombre no genera un slug valido.');
  process.exit(1);
}

const imageExtension = extname(imageSource).toLowerCase() || extname(basename(imageSource));
if (!extensionesPermitidas.has(imageExtension)) {
  console.error(`Extension de imagen no permitida: ${imageExtension}`);
  process.exit(1);
}

const imageDir = resolve('public/images/productos/reales');
const imageName = `${slug}${imageExtension}`;
const imageTarget = resolve(imageDir, imageName);
const yamlTarget = resolve('src/content/productos', `${slug}.yaml`);

if (existsSync(yamlTarget)) {
  console.error(`Ya existe el producto: ${yamlTarget}`);
  process.exit(1);
}

mkdirSync(imageDir, { recursive: true });
copyFileSync(imageSource, imageTarget);

const fields = [
  ['nombre', args.nombre],
  ['linea', args.linea],
  ['imagen', `/images/productos/reales/${imageName}`],
  ['descripcion', args.descripcion],
  ['marca', args.marca],
  ['presentacion', args.presentacion],
  ['uso', args.uso],
];

const yaml = [
  ...fields
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${yamlString(value)}`),
  args.destacado === 'true' ? 'destacado: true' : null,
]
  .filter(Boolean)
  .join('\n');

writeFileSync(yamlTarget, `${yaml}\n`);

console.log(`Producto creado: ${yamlTarget}`);
console.log(`Imagen copiada: ${imageTarget}`);
