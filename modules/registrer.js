import { showScene } from "../utils/scenes.js";

export function configuarRegistro(){
    const form = document.getElementById('formRegistro');
    const edad= document.getElementById('edad');
    const mayorEdad = document.getElementById('mayorEdad');
    const mensaje = document.getElementById('mensajeRegistro');
    const irLogin = document.getElementById('irLogin');

    // Mostrar/ocultar el campo de edad si marca "Soy mayor de edad"
    mayorEdad.addEventListener('change', ()=>{
        edad.style.display = mayorEdad.checked ? 'block' : 'none';

    });

    
    // Cambiar de escena a Login
    irLogin.addEventListener('click', () => showScene('login'));


    // Capturamos todos los campos del formulario
    const usuario = document.getElementById('usuario');
    const pass = document.getElementById('password');
    const tel = document.getElementById('telefono');
    const cp = document.getElementById('postal');
    
    //Capturamos todos los id para errores de los campos del formulario
    const errorUsuario = document.getElementById('errorUsuario');
    const errorPassword = document.getElementById('errorPassword');
    const errorTelefono = document.getElementById('errorTelefono');
    const errorPostal = document.getElementById('errorPostal');
    const errorMayorEdad = document.getElementById('errorMayorEdad');
    const erroredad = document.getElementById('errorEdad');


    //Validar cada campo al salir del foco (evento 'blur')
    usuario.addEventListener('blur', ()=>{
        if(usuario.value.length < 3){
            errorUsuario.textContent = 'El nombre de usuario debe tener al menos 3 caracteres.'
        }else{
            errorUsuario.textContent = '';
        }
    });

    pass.addEventListener('blur', ()=>{
        const valido = /[A-Z]/.test(pass.value) && /[a-z]/.test(pass.value) && pass.value.length >= 8
        if(!valido){
            errorPassword.textContent='La contraseña debe tener 8 caracteres, una mayúscula y una minúscula.'
        }else{
            errorPassword.textContent='';
        }
    });

    

    tel.addEventListener('blur', ()=>{
        if(!/^\d{9}$/.test(tel.value)){
            errorTelefono.textContent='El teléfono debe tener 9 dígitos.';
        }else{
            errorTelefono.textContent='';
        }

    });

    cp.addEventListener('blur', ()=>{
        if(!/^\d{5}$/.test(cp.value)){
            errorPostal.textContent='El código postal debe tener 5 dígitos.'
        }else{
            errorPostal.textContent='';
        }
    });

    // Edad solo si se muestra
    edad.addEventListener('blur', ()=>{
        if(edad.style.display !== 'none' && (edad.value < 18 || edad.value >100)){
            erroredad.textContent='Debes ser mayor de 18 años'
        }else{
            erroredad.textContent='';
        }
    });

 // ===== 👁️ Mostrar / ocultar contraseña =====
const toggleIcon = document.getElementById("togglePassword");//-->Preguntar como funciona

toggleIcon.addEventListener("click", () => {
  const esPassword = pass.type === "password";
  pass.type = esPassword ? "text" : "password";
  toggleIcon.classList.toggle("fa-eye");
  toggleIcon.classList.toggle("fa-eye-slash");
});


    // Al enviar el formulario
    form.addEventListener('submit', (e)=>{//-->Preguntar como funciona
        e.preventDefault();

        const nombreUsuario = usuario.value.trim();
        const passwordVal = pass.value;
        const telefonoVal = tel.value;
        const postalVal = cp.value;

        // Verificar si ya existe ese usuario
        if(localStorage.getItem(nombreUsuario)){
        mensaje.textContent ='❌El usuario ya existe.';
        return;
        }

        // Guardar datos del usuario
        localStorage.setItem(nombreUsuario, JSON.stringify({password: passwordVal, telefono: telefonoVal, postal: postalVal}));

        mensaje.textContent='✅Registro completado. Ahora inicia sesión.';

        form.reset();





    })

    

    
    
}
