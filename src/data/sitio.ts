/** Datos generales del sitio: identidad, contacto y navegación. */
export const SITIO = {
  nombre: 'Jhon Byron Quiroz',
  ciudad: 'Medellín',
  descripcion:
    'Jhon Byron Quiroz, la persona de tecnología de las empresas que no tienen una. Medellín, Colombia.',
  lema: 'Tú conoces tu negocio. Yo construyo la tecnología que lo hace funcionar.',
  correo: 'jhonbyronquirozperez043@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jhon-byron-quiroz-perez-504364427/',
} as const;

export const SECCIONES = [
  { id: 'sobre-mi', nombre: 'Sobre mí' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'trayectoria', nombre: 'Trayectoria' },
  { id: 'contacto', nombre: 'Contacto' },
] as const;
