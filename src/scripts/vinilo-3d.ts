import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  ColorManagement,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { pulso } from './pulso';
import { quieto } from './util';

/** Giro por cuadro cuando nadie toca el disco. */
const GIRO = 0.012;
/** Base del brazo en el plano del plato. */
const BASE = { x: 3.15, z: -2.35 };
const LARGO_BRAZO = 3.8;

/** Giro del brazo que deja la aguja sobre la banda `i`. */
function anguloBrazo(i: number) {
  const radio = 2.72 - i * 0.47;
  const d = Math.hypot(BASE.x, BASE.z);
  const cos = (d * d + LARGO_BRAZO ** 2 - radio ** 2) / (2 * d * LARGO_BRAZO);
  return Math.atan2(-BASE.x, -BASE.z) + Math.acos(Math.max(-1, Math.min(1, cos)));
}

/**
 * Monta el tocadiscos en `contenedor` y devuelve la función que mueve la aguja
 * a otra etapa. Lanza un error si el navegador no puede crear WebGL.
 */
export function montarVinilo(contenedor: HTMLElement, etiqueta: HTMLCanvasElement, inicial: number) {
  // Los colores de los materiales están ajustados a ojo, sin conversión a espacio lineal.
  ColorManagement.enabled = false;

  const render = new WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio, 2));

  const escena = new Scene();
  const camara = new PerspectiveCamera(32, 1, 0.1, 60);
  camara.position.set(0, 8.6, 7.6);
  camara.lookAt(0, -0.15, 0.1);

  const luz = new DirectionalLight(0xffffff, 0.55 * Math.PI);
  luz.position.set(-4, 7, 2);
  escena.add(new AmbientLight(0xffffff, 0.82 * Math.PI), luz);

  const textura = new CanvasTexture(etiqueta);
  textura.colorSpace = SRGBColorSpace;
  textura.anisotropy = render.capabilities.getMaxAnisotropy();

  const canto = new MeshLambertMaterial({ color: 0x0f0817 });
  const cara = new MeshLambertMaterial({ map: textura });
  const blanco = new MeshLambertMaterial({ color: 0xffffff });
  const negro = new MeshLambertMaterial({ color: 0x1b1026 });
  const rojo = new MeshLambertMaterial({ color: 0xc92a12 });

  const plato = new Mesh(new CylinderGeometry(3.12, 3.12, 0.2, 96), rojo);
  plato.position.y = -0.2;
  const disco = new Mesh(new CylinderGeometry(3, 3, 0.1, 128), [canto, cara, canto]);
  const giradiscos = new Group().add(plato, disco);

  const eje = new Mesh(new CylinderGeometry(0.34, 0.34, 0.6, 40), negro);
  const tubo = new Mesh(new CylinderGeometry(0.065, 0.065, 3.7, 16), blanco);
  tubo.rotation.x = Math.PI / 2;
  tubo.position.set(0, 0.34, 1.85);
  const cabezal = new Mesh(new BoxGeometry(0.3, 0.16, 0.55), negro);
  cabezal.position.set(0, 0.24, 3.75);
  const brazo = new Group().add(eje, tubo, cabezal);
  brazo.position.set(BASE.x, 0.02, BASE.z);
  brazo.rotation.y = anguloBrazo(inicial);
  escena.add(giradiscos, brazo);

  const pintar = () => render.render(escena, camara);
  contenedor.append(render.domElement);
  new ResizeObserver(() => {
    render.setSize(contenedor.clientWidth, contenedor.clientWidth, false);
    pintar();
  }).observe(contenedor);

  // Se puede girar a mano, como un DJ.
  let etapa = inicial;
  let velocidad = GIRO;
  let agarre: number | null = null;
  contenedor.onpointerdown = (e) => {
    agarre = e.clientX;
    contenedor.setPointerCapture(e.pointerId);
    contenedor.style.cursor = 'grabbing';
  };
  contenedor.onpointermove = (e) => {
    if (agarre === null) return;
    velocidad = (e.clientX - agarre) * -0.006;
    agarre = e.clientX;
    if (quieto) {
      disco.rotation.y -= velocidad;
      pintar();
    }
  };
  contenedor.onpointerup = contenedor.onpointercancel = () => {
    agarre = null;
    contenedor.style.cursor = '';
  };

  if (!quieto) {
    let cuadro = 0;
    let antes = 0;
    let scrollAntes = 0;
    const girar = (ahora: number) => {
      cuadro = requestAnimationFrame(girar);
      const k = Math.min(3, (ahora - antes) / 16.7 || 1);
      antes = ahora;
      // El scroll acelera el disco.
      const impulso = Math.min(0.09, Math.abs(scrollY - scrollAntes) * 0.0012);
      scrollAntes = scrollY;
      if (agarre === null) velocidad += (GIRO + impulso - velocidad) * 0.06 * k;
      disco.rotation.y -= velocidad * k;
      brazo.rotation.y += (anguloBrazo(etapa) - brazo.rotation.y) * 0.08 * k;
      pulso.golpe *= 0.86;
      giradiscos.position.y = pulso.golpe * 0.12;
      pintar();
    };
    // Fuera de pantalla no se gasta batería.
    new IntersectionObserver((entradas) => {
      cancelAnimationFrame(cuadro);
      if (!entradas.at(-1)?.isIntersecting) return;
      antes = performance.now();
      scrollAntes = scrollY;
      cuadro = requestAnimationFrame(girar);
    }).observe(contenedor);
  }

  return (i: number) => {
    etapa = i;
    textura.needsUpdate = true;
    if (quieto) {
      brazo.rotation.y = anguloBrazo(i);
      pintar();
    }
  };
}
