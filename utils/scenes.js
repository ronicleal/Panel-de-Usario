/**
 * Permite cambiar entre pantallas (escenas).
 * Oculta todas las secciones con clase .scene y muestra solo la seleccionada.
 * @param {string} id - ID de la escena que se quiere mostrar.
 */
export function showScene(id) {
  document.querySelectorAll('.scene').forEach(
    element => element.classList.remove('active')
  );
  document.getElementById(id).classList.add('active');
}