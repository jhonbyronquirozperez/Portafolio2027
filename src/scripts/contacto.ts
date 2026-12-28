import { uno } from './util';

export function iniciarContacto() {
  const boton = uno('#copiar');
  const correo = uno('#correo');
  const texto = boton.textContent;
  let espera = 0;

  boton.onclick = async () => {
    try {
      await navigator.clipboard.writeText(correo.textContent.trim());
      boton.textContent = 'Copiado';
    } catch {
      // Sin permiso de portapapeles: dejamos el correo seleccionado para copiarlo a mano.
      getSelection()?.selectAllChildren(correo);
      boton.textContent = 'Correo seleccionado';
    }
    clearTimeout(espera);
    espera = window.setTimeout(() => (boton.textContent = texto), 2000);
  };
}
