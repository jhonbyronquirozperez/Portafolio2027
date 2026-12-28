import { alAcercarse, todos, uno } from './util';

/** Lista de áreas + retrato. GSAP se descarga solo al acercarse a la sección. */
export function iniciarRetrato() {
  const botones = todos<HTMLButtonElement>('#areas button');
  const cargar = () => import('./retrato-animado');

  uno('#areas').onclick = (e) => {
    const boton = (e.target as Element).closest('button');
    if (!boton) return;
    const elegida = boton.getAttribute('aria-pressed') === 'true' ? -1 : botones.indexOf(boton);
    botones.forEach((b, i) => b.setAttribute('aria-pressed', `${i === elegida}`));
    cargar().then((m) => m.separarPieza(elegida));
  };

  alAcercarse(uno('#cara'), cargar);
}
