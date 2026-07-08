import { defineCollection, z } from 'astro:content';

const productos = defineCollection({
  type: 'data',
  schema: z.object({
    nombre: z.string().trim().min(2).max(80),
    linea: z.enum(['agroquimicos', 'fertilizantes', 'salud-animal', 'semillas']),
    imagen: z
      .string()
      .trim()
      .regex(/^\/images\/productos\/[\w./-]+\.(avif|webp|png|jpe?g|svg)$/i),
    descripcion: z.string().trim().min(10).max(220),
    marca: z.string().trim().max(80).optional(),
    presentacion: z.string().trim().max(80).optional(),
    uso: z.string().trim().max(120).optional(),
    estado: z.enum(['disponible', 'consultar', 'agotado']).optional(),
    beneficios: z.array(z.string().trim().min(3).max(90)).max(4).optional(),
    orden: z.number().int().min(1).max(999).optional(),
    destacado: z.boolean().optional(),
  }),
});

export const collections = { productos };
