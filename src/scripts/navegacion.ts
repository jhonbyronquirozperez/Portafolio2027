import { todos } from './util';

/** Marca en el menú la sección que cruza el centro de la pantalla. */
export function iniciarNavegacion() {
  const enlaces = todos<HTMLAnchorElement>('header nav a');
  const io = new IntersectionObserver(
    (entradas) => {
      for (const { target, isIntersecting } of entradas) {
        const enlace = enlaces.find((a) => a.hash === `#${target.id}`);
        if (isIntersecting) enlace?.setAttribute('aria-current', 'location');
        else enlace?.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  todos('main > section').forEach((s) => io.observe(s));
}
