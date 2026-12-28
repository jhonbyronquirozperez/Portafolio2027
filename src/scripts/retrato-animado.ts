import { gsap } from 'gsap';
import { quieto, uno } from './util';

const cara = uno<SVGSVGElement>('#cara');
const pieza = (id: string | number) => uno<SVGElement>(`[data-p="${id}"]`, cara);

/** Hacia dónde sale cada pieza [x, y] al elegir su área. */
const SALIDAS = [
  [-46, -40],
  [-46, 46],
  [46, -40],
  [46, 46],
];

/** Posición de partida [x, y, giro] de cada pieza antes de armarse. */
const DISPERSAS: Record<string, [number, number, number]> = {
  0: [-150, -120, -25],
  1: [-170, 150, 20],
  2: [150, -130, 22],
  3: [160, 150, -24],
  pelo: [40, -190, 14],
  nariz: [0, -60, 90],
  cuerpo: [0, 150, 0],
};

const armado = quieto ? null : prepararArmado();

/** Separa la pieza del área elegida y devuelve las demás a su sitio (-1: todas). */
export function separarPieza(elegida: number) {
  armado?.progress(1);
  SALIDAS.forEach(([x, y], i) =>
    gsap.to(pieza(i), {
      x: i === elegida ? x : 0,
      y: i === elegida ? y : 0,
      duration: quieto ? 0 : 0.45,
      ease: 'back.out(2.2)',
      overwrite: 'auto',
    }),
  );
}

/** El retrato se arma con el scroll y los ojos siguen al puntero. */
function prepararArmado() {
  const linea = gsap.timeline({ paused: true });
  const factor = innerWidth < 820 ? 0.3 : 1;
  for (const [id, [x, y, rotation]] of Object.entries(DISPERSAS)) {
    linea.fromTo(
      pieza(id),
      { x: x * factor, y: y * factor, rotation, transformOrigin: '50% 50%' },
      { x: 0, y: 0, rotation: 0, duration: 1, ease: 'power2.inOut' },
      id === 'cuerpo' ? 0 : 0.08,
    );
  }

  // Empieza con el borde superior al 95 % de la pantalla y acaba con el centro al 58 %.
  let antes = 0;
  const avanzar = () => {
    const r = cara.getBoundingClientRect();
    const recorrido = (innerHeight * 0.95 - r.top) / (r.height / 2 + innerHeight * 0.37);
    const progress = Math.min(1, Math.max(0, recorrido));
    if (progress === antes) return;
    antes = progress;
    gsap.to(linea, { progress, duration: 0.35, overwrite: true });
  };
  addEventListener('scroll', avanzar, { passive: true });
  addEventListener('resize', avanzar, { passive: true });
  avanzar();

  const ojos = cara.querySelectorAll('.ojo');
  addEventListener(
    'pointermove',
    (e) => {
      const r = cara.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      gsap.to(ojos, {
        x: ((e.clientX - r.left - r.width / 2) / innerWidth) * 26,
        y: ((e.clientY - r.top - r.height * 0.33) / innerHeight) * 26,
        duration: 0.4,
        overwrite: true,
      });
    },
    { passive: true },
  );

  return linea;
}
