export const NEGOCIO = {
  marca: 'MultiAgro',
  descriptor: 'Distribuciones Agrícolas',
  nombre: 'MultiAgro Distribuciones Agrícolas',
  ciudad: 'San Gabriel',
  provincia: 'Carchi',
  direccion: 'H5V9+25F, Esquina, San Gabriel, Carchi',
  telefonoFijo: '(06) 227-0146',
  whatsapp: '593996433530',
  whatsappDisplay: '099 643 3530',
  whatsappMensaje: 'Hola, quisiera cotizar productos de MultiAgro Distribuciones Agrícolas.',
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
