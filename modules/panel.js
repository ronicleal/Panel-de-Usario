import { showScene } from "../utils/scenes.js";

export function configurarPanel(){
    const cerrar = document.getElementById('cerrarSesion');

    cerrar.addEventListener('click', () =>{
        //Eliminar cookie

        document.cookie = 'usuario=; max-age=0';
        showScene('login');
    });

    
}