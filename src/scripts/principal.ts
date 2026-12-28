/**
 * Entrada única de la página: un solo archivo pequeño en la carga inicial.
 * GSAP (retrato) y Three.js (vinilo) se piden aparte, al acercarse a su sección.
 */
import { iniciarContacto } from './contacto';
import { iniciarHilo } from './hilo';
import { iniciarNavegacion } from './navegacion';
import { iniciarRetrato } from './retrato';
import { iniciarSecuenciador } from './secuenciador';
import { iniciarTrayectoria } from './trayectoria';

// Primero se ve el texto; el hilo empieza a dibujarse en el cuadro siguiente.
requestAnimationFrame(() => setTimeout(iniciarHilo));
iniciarNavegacion();
iniciarRetrato();
iniciarSecuenciador();
iniciarTrayectoria();
iniciarContacto();
