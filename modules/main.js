import { configurarCookies } from "../modules/cookies.js";
import { configuarRegistro } from "./registrer.js";
import { configurarLogin } from "./login.js";
import { configurarPanel } from "./panel.js";
import { showScene } from "../utils/scenes.js";
import { configuracionTema } from "./tema.js";



// Inicializa todas las funciones al cargar la página
configurarCookies();
configuarRegistro();
configurarLogin();
configurarPanel();
configuracionTema();


// Mostrar la primera escena por defecto (registro)
showScene('registro');

//-----Me falta---------
//Cambiar tema oscuro o claro
//Meterle CSS ordenado con variables