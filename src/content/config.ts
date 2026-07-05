import { defineCollection, z } from 'astro:content';

const productos = defineCollection({
  type: 'data',
  schema: z.object({
    nombre: z.string(),
    linea: z.enum(['agroquimicos', 'fertilizantes', 'salud-animal', 'semillas']),
    imagen: z.string(),
    descripcion: z.string(),
    marca: z.string().optional(),
    presentacion: z.string().optional(),
    uso: z.string().optional(),
    destacado: z.boolean().optional(),
  }),
});

export const collections = { productos };
