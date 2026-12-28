/** Etapas profesionales. Cada una es un tema de la lista y una banda del vinilo. */
export interface Etapa {
  lugar: string;
  fechas: string;
  detalle: string;
  color: string;
}

export const TRAYECTORIA: Etapa[] = [
  {
    lugar: 'Cueros Vélez',
    fechas: '2019 a 2022',
    detalle: 'Desarrollador. Módulos de inventario, facturación, ventas y reportes.',
    color: '#FFC21A',
  },
  {
    lugar: 'Aulas Amigas',
    fechas: '2022 a 2023',
    detalle: 'Programador full stack. Sitio web, CRM, ERP, app móvil y tienda en línea.',
    color: '#FF7EB0',
  },
  {
    lugar: 'Cymetria',
    fechas: '2025 a 2026',
    detalle: 'Ingeniero de datos. Disponibilidad y calidad de los datos de la compañía.',
    color: '#8FD6FF',
  },
  {
    lugar: 'Docencia',
    fechas: '2024 y 2026',
    detalle: 'Programación en la Alianza Francesa e ingeniería de datos en Nodo EAFIT.',
    color: '#FFFFFF',
  },
];
