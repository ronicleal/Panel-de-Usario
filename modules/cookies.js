//Mostrar banner de cookies si el usuario no ha aceptado
export function configurarCookies() {
    const banner = document.getElementById('cookieBanner');
    const botonAceptar = document.getElementById('aceptarCookies');

    // Buscar si ya existe la cookie de consentimiento
    const cookiesAceptadas = document.cookie.includes('cookiesAccepted=true');

    if (!cookiesAceptadas) {
        banner.classList.add('show');//-->Preguntar que hace show
    }

    //Al darle al boton aceptar, se crea la cookie
    botonAceptar.addEventListener('click', () =>{
        document.cookie = 'cookiesAccepted=true; max-age=' + 60 * 60 * 24 * 365;
        banner.classList.remove('show');
    });

}

