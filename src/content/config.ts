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
