import { AREAS } from '../data/areas';
import { pulso } from './pulso';
import { todos, uno } from './util';

const BPM = 124;
const PASOS = 16;
const DURACION_PASO = 60 / BPM / 4;
/** Segundos de audio que se programan por adelantado. */
const ANTICIPO = 0.14;

export function iniciarSecuenciador() {
  const patron = AREAS.map((a) => [...a.patron].map((c) => c === 'x'));
  const celdas = AREAS.map((_, i) => todos<HTMLButtonElement>(`#sec [data-i="${i}"]`));
  const boton = uno('#suena');

  uno('#sec').onclick = (e) => {
    const celda = (e.target as Element).closest('button');
    if (!celda) return;
    const i = Number(celda.dataset.i);
    const k = Number(celda.dataset.k);
    patron[i][k] = !patron[i][k];
    celda.setAttribute('aria-pressed', `${patron[i][k]}`);
  };

  let caja: ReturnType<typeof crearCaja> | undefined;
  let reloj = 0;
  let paso = 0;
  let siguiente = 0;
  /** Pasos ya programados que todavía no se han marcado en pantalla. */
  let cola: [instante: number, paso: number][] = [];

  const marcar = (paso: number) =>
    celdas.forEach((fila) => fila.forEach((c, k) => c.classList.toggle('ya', k === paso)));

  function tic({ ac, tocar }: NonNullable<typeof caja>) {
    while (siguiente < ac.currentTime + ANTICIPO) {
      patron.forEach((fila, i) => fila[paso] && tocar(i, siguiente));
      cola.push([siguiente, paso]);
      siguiente += DURACION_PASO;
      paso = (paso + 1) % PASOS;
    }
    let ultimo: number | undefined;
    while (cola.length && cola[0][0] <= ac.currentTime) ultimo = cola.shift()![1];
    if (ultimo === undefined) return;
    marcar(ultimo);
    if (ultimo % 4 === 0 && patron[0][ultimo]) pulso.golpe = 1;
  }

  boton.onclick = async () => {
    if (reloj) {
      clearInterval(reloj);
      reloj = 0;
      cola = [];
      marcar(-1);
      boton.textContent = 'Que suene';
      boton.setAttribute('aria-pressed', 'false');
      return;
    }
    try {
      const c = (caja ??= crearCaja());
      await c.ac.resume();
      if (reloj) return; // Doble clic mientras el audio despertaba.
      paso = 0;
      siguiente = c.ac.currentTime + 0.05;
      reloj = window.setInterval(() => tic(c), 25);
      boton.textContent = 'Parar';
      boton.setAttribute('aria-pressed', 'true');
    } catch {
      boton.textContent = 'Sin sonido aquí';
    }
  };
}

/** Sintetiza los cuatro sonidos con Web Audio: bombo, platillo, acorde y palmas. */
function crearCaja() {
  const ac = new AudioContext();
  const salida = ac.createGain();
  salida.gain.value = 0.5;
  salida.connect(ac.destination);

  const ruido = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
  const muestras = ruido.getChannelData(0);
  for (let i = 0; i < muestras.length; i++) muestras[i] = Math.random() * 2 - 1;

  function volumen(t: number, inicial: number, caida: number) {
    const g = ac.createGain();
    g.gain.setValueAtTime(inicial, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + caida);
    g.connect(salida);
    return g;
  }

  function bombo(t: number) {
    const o = ac.createOscillator();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.12);
    o.connect(volumen(t, 1, 0.32));
    o.start(t);
    o.stop(t + 0.34);
  }

  function acorde(t: number) {
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1800, t);
    f.frequency.exponentialRampToValueAtTime(300, t + 0.2);
    f.connect(volumen(t, 0.13, 0.24));
    for (const nota of [220, 261.6, 329.6, 392]) {
      const o = ac.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = nota;
      o.connect(f);
      o.start(t);
      o.stop(t + 0.26);
    }
  }

  function soplo(t: number, tipo: BiquadFilterType, hz: number, inicial: number, caida: number) {
    const f = ac.createBiquadFilter();
    f.type = tipo;
    f.frequency.value = hz;
    f.connect(volumen(t, inicial, caida));
    const r = ac.createBufferSource();
    r.buffer = ruido;
    r.connect(f);
    r.start(t);
    r.stop(t + 0.25);
  }

  // Mismo orden que AREAS.
  const sonidos = [
    bombo,
    (t: number) => soplo(t, 'highpass', 8000, 0.3, 0.09),
    acorde,
    (t: number) => soplo(t, 'bandpass', 1500, 0.7, 0.17),
  ];
  return { ac, tocar: (i: number, t: number) => sonidos[i](t) };
}
