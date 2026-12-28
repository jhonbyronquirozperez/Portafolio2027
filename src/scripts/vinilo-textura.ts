import { TRAYECTORIA } from '../data/trayectoria';

const LADO = 1400;
const TEXTO = 'JHON BYRON QUIROZ, LADO A, 124 BPM, ';

/** Cara del disco en un canvas 2D: una banda de surcos por etapa y la etiqueta. */
export function crearEtiqueta() {
  const lienzo = document.createElement('canvas');
  lienzo.width = lienzo.height = LADO;
  const c = lienzo.getContext('2d')!;
  const R = LADO / 2;

  const circulo = (radio: number, color: string) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(0, 0, radio, 0, 7);
    c.fill();
  };

  function dibujar(elegida: number) {
    c.setTransform(1, 0, 0, 1, R, R);
    c.fillStyle = '#1B1026';
    c.fillRect(-R, -R, LADO, LADO);
    c.lineJoin = 'round';

    let r = 664;
    TRAYECTORIA.forEach(({ color }, banda) => {
      const activa = banda === elegida;
      c.globalAlpha = activa ? 1 : 0.42;
      c.lineWidth = activa ? 5 : 3;
      c.strokeStyle = color;
      for (let surco = 0; surco < 8; surco++) {
        c.beginPath();
        for (let i = 0; i <= 720; i++) {
          const a = (i / 720) * 2 * Math.PI;
          const fase = ((i / 720) * 16 + banda * 0.25) % 1;
          const q = r + 7 * Math.exp(-fase * 5) * Math.sin(i * 1.9);
          c.lineTo(q * Math.cos(a), q * Math.sin(a));
        }
        c.stroke();
        r -= 12;
      }
      r -= 14;
    });
    c.globalAlpha = 1;

    circulo(222, '#FF6038');
    c.fillStyle = '#1B1026';
    c.font = '900 50px Archivo, Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    [...TEXTO].forEach((letra, i) => {
      c.save();
      c.rotate((i / TEXTO.length) * 2 * Math.PI);
      c.fillText(letra, 0, -172);
      c.restore();
    });
    circulo(92, '#1B1026');
    circulo(20, '#B9A5FF');
  }

  return { lienzo, dibujar };
}
