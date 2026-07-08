import { LINEAS, type Linea } from '../data/lineas';

export interface ProductoData {
  nombre: string;
  linea: Linea['id'];
  imagen: string;
  descripcion: string;
  marca?: string;
  presentacion?: string;
  uso?: string;
  estado?: 'disponible' | 'consultar' | 'agotado';
  beneficios?: string[];
  orden?: number;
  destacado?: boolean;
}

export interface LineaConProductos extends Linea {
  productos: ProductoData[];
}

export function agruparPorLinea(productos: ProductoData[]): LineaConProductos[] {
  return LINEAS.map((linea) => ({
    ...linea,
    productos: productos
      .filter((p) => p.linea === linea.id)
      .sort((a, b) => {
        if (Boolean(a.destacado) !== Boolean(b.destacado)) return a.destacado ? -1 : 1;
        const ordenA = a.orden ?? Number.MAX_SAFE_INTEGER;
        const ordenB = b.orden ?? Number.MAX_SAFE_INTEGER;
        if (ordenA !== ordenB) return ordenA - ordenB;
        return a.nombre.localeCompare(b.nombre);
      }),
  }));
}
