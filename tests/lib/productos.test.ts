import { describe, it, expect } from 'vitest';
import { agruparPorLinea } from '../../src/lib/productos';

describe('agruparPorLinea', () => {
  it('agrupa productos por línea y los ordena por destacado, orden y nombre', () => {
    const productos = [
      { nombre: 'Zeta Fungicida', linea: 'agroquimicos' as const, imagen: '/a.svg', descripcion: 'x', orden: 2 },
      { nombre: 'Alfa Fungicida', linea: 'agroquimicos' as const, imagen: '/b.svg', descripcion: 'y', orden: 1 },
      { nombre: 'Destacado', linea: 'agroquimicos' as const, imagen: '/d.svg', descripcion: 'w', destacado: true },
      { nombre: 'Fertilizante NPK', linea: 'fertilizantes' as const, imagen: '/c.svg', descripcion: 'z' },
    ];

    const resultado = agruparPorLinea(productos);
    const agroquimicos = resultado.find((l) => l.id === 'agroquimicos')!;

    expect(agroquimicos.productos.map((p) => p.nombre)).toEqual([
      'Destacado',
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
