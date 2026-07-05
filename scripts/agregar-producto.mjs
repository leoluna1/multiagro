import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';

const lineas = new Set(['agroquimicos', 'fertilizantes', 'salud-animal', 'semillas']);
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

const required = ['nombre', 'linea', 'descripcion', 'imagen'];
const missing = required.filter((key) => !args[key]);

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

if (missing.length > 0 || !lineas.has(args.linea)) {
  console.error(
    [
      'Uso:',
      'node scripts/agregar-producto.mjs --nombre="Producto" --linea=agroquimicos --descripcion="Descripcion corta" --imagen="/ruta/foto.jpg"',
      '',
      'Lineas validas: agroquimicos, fertilizantes, salud-animal, semillas',
      missing.length > 0 ? `Faltan: ${missing.join(', ')}` : '',
      args.linea && !lineas.has(args.linea) ? `Linea invalida: ${args.linea}` : '',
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
const imageExtension = extname(imageSource).toLowerCase() || extname(basename(imageSource));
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
