import { alAcercarse, todos, uno } from './util';

/** Lista de etapas + vinilo. Three.js se descarga solo al acercarse a la sección. */
export function iniciarTrayectoria() {
  const botones = todos<HTMLButtonElement>('#temas button');
  const contenedor = uno('#vinilo');
  let elegida = 0;
  let alElegir: ((i: number) => void) | undefined;

  uno('#temas').onclick = (e) => {
    const boton = (e.target as Element).closest('button');
    if (!boton) return;
    elegida = botones.indexOf(boton);
    botones.forEach((b, i) => b.setAttribute('aria-pressed', `${i === elegida}`));
    alElegir?.(elegida);
  };

  alAcercarse(contenedor, async () => {
    const [{ crearEtiqueta }] = await Promise.all([import('./vinilo-textura'), document.fonts.ready]);
    const etiqueta = crearEtiqueta();
    etiqueta.dibujar(elegida);
    try {
      const { montarVinilo } = await import('./vinilo-3d');
      const elegirEn3D = montarVinilo(contenedor, etiqueta.lienzo, elegida);
      alElegir = (i) => {
        etiqueta.dibujar(i);
        elegirEn3D(i);
      };
      // Por si se eligió otra etapa mientras se descargaba.
      alElegir(elegida);
    } catch {
      // Sin WebGL (o sin conexión): el mismo disco, plano.
      contenedor.replaceChildren(etiqueta.lienzo);
      contenedor.classList.add('plano');
      alElegir = etiqueta.dibujar;
      alElegir(elegida);
    }
  });
}
