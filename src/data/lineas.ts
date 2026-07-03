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
