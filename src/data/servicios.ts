export interface Servicio {
  nombre: string;
  detalle: string;
}

export const SERVICIOS: Servicio[] = [
  {
    nombre: 'Diagnóstico',
    detalle: 'Reviso tus sistemas y te digo qué falla y qué arreglar primero.',
  },
  {
    nombre: 'Proyecto',
    detalle: 'Construyo o conecto lo que haga falta, con alcance y fecha acordados.',
  },
  {
    nombre: 'Acompañamiento',
    detalle: 'Cada mes reviso, ajusto y mejoro lo que ya funciona.',
  },
];
