import { LINEAS, type Linea } from '../data/lineas';

export interface ProductoData {
  nombre: string;
  linea: Linea['id'];
  imagen: string;
  descripcion: string;
  marca?: string;
  presentacion?: string;
  uso?: string;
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
      .sort((a, b) => a.nombre.localeCompare(b.nombre)),
  }));
}
