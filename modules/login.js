import { showScene } from "../utils/scenes.js";

export function configurarLogin() {
  const form = document.getElementById('formLogin');
  const mensaje = document.getElementById('mensajeLogin');
  const irRegistro = document.getElementById('irRegistro');

  const passLogin = document.getElementById('passwordLogin');
  const toggleIconLogin = document.getElementById('togglePasswordLogin');

  // Mostrar/ocultar contraseña
    toggleIconLogin.addEventListener('click', () => {// -->Preguntar como funciona
        const esPassword = passLogin.type === "password";
        passLogin.type = esPassword ? "text" : "password";
        toggleIconLogin.classList.toggle("fa-eye");
        toggleIconLogin.classList.toggle("fa-eye-slash");
    });

  // Volver a registro
  irRegistro.addEventListener('click', () => showScene('registro'));

  form.addEventListener('submit', e => {
    e.preventDefault();

    const usuario = document.getElementById('usuarioLogin').value.trim();
    const pass = document.getElementById('passwordLogin').value;

    const datosCadena = localStorage.getItem(usuario);

    if(!datosCadena){
      mensaje.textContent = '❌ Usuario o contraseña incorrectos.';
      return;
    }

    let datosUsuario;
    try {
      datosUsuario = JSON.parse(datosCadena);
    } catch (err) {
      mensaje.textContent = '❌ Error interno. Intenta registrarte de nuevo.';
      return;
    }

    if(datosUsuario.password !== pass){
      mensaje.textContent = '❌ Usuario o contraseña incorrectos.';
      return;
    }else{
        mensaje.textContent='✅Usuario y contraseña correctos';
    }

    // Guardar cookie de sesión 1 día
    document.cookie = `usuario=${usuario}; max-age=${60 * 60 * 24}`;

    showScene('panel');
    const bienvenida = document.getElementById('bienvenida');
    if(bienvenida){
        bienvenida.textContent = `Bienvenido, ${usuario}!`;
    } 
  });

  
}