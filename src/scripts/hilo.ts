import { quieto, todos, uno } from './util';

const SVG = 'http://www.w3.org/2000/svg';

type Curva = (t: number) => number;
const salida: Curva = (t) => 1 - (1 - t) ** 3;
const entradaSalida: Curva = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);

/**
 * El hilo: una sola línea que dibuja las iniciales sobre `#mono`, baja por los
 * márgenes cruzando entre secciones y termina junto al correo. Se va trazando
 * a medida que se baja por la página.
 */
export function iniciarHilo() {
  const hilo = uno<SVGSVGElement>('#hilo');
  const main = uno('main');
  const mono = uno('#mono');
  const correo = uno('#correo');
  const secciones = ['#sobre-mi', '#servicios', '#trayectoria'].map((s) => uno(s));

  let largo = 0;
  let largoIniciales = 0;
  /** Puntos [altura en la página, longitud recorrida] del tramo que baja. */
  let bajada: [y: number, l: number][] = [];
  let trazos: SVGPathElement[] = [];
  let dibujado = 0;
  /** Terminó (o se saltó) el dibujo de las iniciales y manda el scroll. */
  let listo = false;

  function medir() {
    const ancho = document.documentElement.clientWidth;
    const alto = main.offsetHeight;
    const margen = parseFloat(getComputedStyle(secciones[0]).paddingLeft);
    const top = main.getBoundingClientRect().top;
    const m = mono.getBoundingClientRect();
    const c = correo.getBoundingClientRect();
    const [sobreMi, servicios, trayectoria] = secciones.map((s) => {
      const r = s.getBoundingClientRect();
      return { arriba: r.top - top, abajo: r.bottom - top };
    });

    const grosor = Math.max(9, Math.min(30, ancho * 0.021));
    const escala = m.width / 828;

    // Iniciales, en las coordenadas del dibujo original.
    const X = (u: number) => (m.left + (u - 17) * escala).toFixed(1);
    const Y = (v: number) => (m.top - top + (v - 37) * escala).toFixed(1);
    const arco = (r: number, giro: 0 | 1, u: number, v: number) =>
      `A${r * escala} ${r * escala} 0 0 ${giro} ${X(u)} ${Y(v)}`;
    const iniciales =
      `M${X(40)} ${Y(300)}${arco(80, 0, 200, 300)}V${Y(60)}H${X(325)}${arco(75, 1, 325, 210)}` +
      `H${X(200)}H${X(340)}${arco(85, 1, 340, 380)}H${X(685)}${arco(160, 1, 685, 60)}` +
      `${arco(160, 1, 798, 333)}L${X(735)} ${Y(270)}L${X(845)} ${Y(380)}`;

    // Bajada: rectas y cuartos de círculo, anotando la longitud en cada vértice.
    const izquierda = margen / 2;
    const derecha = ancho - margen / 2;
    const r = Math.min(margen / 2, 46);
    let d = iniciales;
    let x = +X(845);
    let y = +Y(380);

    const aux = document.createElementNS(SVG, 'path');
    aux.setAttribute('d', iniciales);
    largoIniciales = aux.getTotalLength();
    let l = largoIniciales;
    bajada = [[y, l]];

    const horizontal = (hasta: number) => {
      d += `H${hasta}`;
      l += Math.abs(hasta - x);
      x = hasta;
      bajada.push([y, l]);
    };
    const vertical = (hasta: number) => {
      d += `V${hasta}`;
      l += Math.abs(hasta - y);
      y = hasta;
      bajada.push([y, l]);
    };
    const esquina = (dx: 1 | -1, giro: 0 | 1) => {
      x += dx * r;
      y += r;
      d += `A${r} ${r} 0 0 ${giro} ${x} ${y}`;
      l += (Math.PI / 2) * r;
      bajada.push([y, l]);
    };
    const cruzarAIzquierda = (altura: number) => {
      vertical(altura - r);
      esquina(-1, 1);
      horizontal(izquierda + r);
      esquina(-1, 0);
    };
    const cruzarADerecha = (altura: number) => {
      vertical(altura - r);
      esquina(1, 0);
      horizontal(derecha - r);
      esquina(1, 1);
    };
    const cruce = (abajo: number) => abajo - Math.max(44, margen * 0.5);

    horizontal(derecha - r);
    esquina(1, 1);
    cruzarAIzquierda(cruce(sobreMi.abajo));
    cruzarADerecha(cruce(servicios.abajo));
    cruzarAIzquierda(cruce(trayectoria.abajo));
    vertical(c.top - top + c.height / 2 - r);
    esquina(1, 0);
    horizontal(Math.max(izquierda + r + 1, c.left - grosor * 1.4));

    // El mismo trazo dos veces: negro dentro de «Servicios» y rojo en el resto.
    const { arriba, abajo } = servicios;
    hilo.setAttribute('width', `${ancho}`);
    hilo.setAttribute('height', `${alto}`);
    hilo.innerHTML =
      `<defs><clipPath id="dentro"><path d="M0 ${arriba}H${ancho}V${abajo}H0Z"/></clipPath>` +
      `<clipPath id="fuera"><path d="M0 0H${ancho}V${arriba}H0ZM0 ${abajo}H${ancho}V${alto}H0Z"/></clipPath></defs>` +
      `<g clip-path="url(#fuera)"><path d="${d}" stroke="#E8361D" stroke-width="${grosor}"/></g>` +
      `<g clip-path="url(#dentro)"><path d="${d}" stroke="#1B1026" stroke-width="${grosor}"/></g>`;
    trazos = todos<SVGPathElement>('g path', hilo);
    largo = trazos[0].getTotalLength();
    trazos.forEach((t) => (t.style.strokeDasharray = `${largo} ${largo}`));
    pintar();
  }

  function pintar() {
    const falta = quieto ? 0 : largo - dibujado;
    trazos.forEach((t) => (t.style.strokeDashoffset = `${falta}`));
  }

  /** Longitud que debe verse para que la punta vaya al 72 % de la pantalla. */
  function meta() {
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) return largo;
    const y = scrollY - main.offsetTop + innerHeight * 0.72;
    const i = bajada.findIndex(([altura]) => altura > y);
    if (i < 0) return largo;
    if (i === 0) return largoIniciales;
    const [y0, l0] = bajada[i - 1];
    const [y1, l1] = bajada[i];
    return l0 + ((l1 - l0) * (y - y0)) / (y1 - y0);
  }

  let cuadro = 0;
  function animar(hasta: number, ms: number, curva: Curva, alTerminar?: () => void) {
    cancelAnimationFrame(cuadro);
    const desde = dibujado;
    const inicio = performance.now();
    const paso = (ahora: number) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / ms));
      dibujado = desde + (hasta - desde) * curva(t);
      pintar();
      if (t < 1) cuadro = requestAnimationFrame(paso);
      else alTerminar?.();
    };
    cuadro = requestAnimationFrame(paso);
  }
  const seguir = () => animar(meta(), 550, salida);

  let anchoAntes = document.documentElement.clientWidth;
  let altoAntes = main.offsetHeight;
  medir();

  if (!quieto) {
    animar(largoIniciales, 2200, entradaSalida, () => {
      listo = true;
      seguir();
    });
    addEventListener(
      'scroll',
      () => {
        if (scrollY > 80) listo = true;
        if (listo) seguir();
      },
      { passive: true },
    );
  }

  new ResizeObserver(() => {
    const ancho = document.documentElement.clientWidth;
    const alto = main.offsetHeight;
    if (ancho === anchoAntes && alto === altoAntes) return;
    anchoAntes = ancho;
    altoAntes = alto;
    medir();
    if (listo && !quieto) {
      cancelAnimationFrame(cuadro);
      dibujado = meta();
      pintar();
    }
  }).observe(main);
}
