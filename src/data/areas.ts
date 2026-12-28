/**
 * Las cuatro áreas de trabajo. Alimentan la lista y el retrato de «Sobre mí»
 * y las pistas del secuenciador de «Servicios».
 */
export interface Area {
  nombre: string;
  detalle: string;
  color: string;
  /** Ritmo inicial, 16 pasos: `x` suena y `.` calla. */
  patron: string;
}

export const AREAS: Area[] = [
  {
    nombre: 'Desarrollo',
    detalle: 'Webs, sistemas internos y conexiones entre programas.',
    color: '#FFC21A',
    patron: 'x...x...x...x...',
  },
  {
    nombre: 'Ingeniería de Datos',
    detalle: 'Inventario, ventas e informes que cuadran.',
    color: '#FFFFFF',
    patron: '..x...x...x...x.',
  },
  {
    nombre: 'Educación y tecnología',
    detalle: 'Que tu equipo entienda y domine las herramientas.',
    color: '#2A3BE8',
    patron: 'x..x..x...x..x..',
  },
  {
    nombre: 'Ciberseguridad',
    detalle: 'Accesos, copias y buenas prácticas en lo que construyo.',
    color: '#FF7EB0',
    patron: '....x.......x..x',
  },
];
