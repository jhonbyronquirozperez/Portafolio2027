/** Busca un elemento que debe existir; si falta, el error dice cuál. */
export function uno<T extends Element = HTMLElement>(selector: string, raiz: ParentNode = document): T {
  const el = raiz.querySelector<T>(selector);
  if (!el) throw new Error(`No se encontró «${selector}»`);
  return el;
}

export const todos = <T extends Element = HTMLElement>(selector: string, raiz: ParentNode = document) => [
  ...raiz.querySelectorAll<T>(selector),
];

/** La persona pidió menos movimiento en su sistema. */
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Ejecuta `accion` una sola vez, cuando `el` está a menos de `margen` de la pantalla. */
export function alAcercarse(el: Element, accion: () => void, margen = '100%') {
  const io = new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      io.disconnect();
      accion();
    },
    { rootMargin: `${margen} 0px` },
  );
  io.observe(el);
}
