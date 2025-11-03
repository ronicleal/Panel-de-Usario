export function configuracionTema() {
    const boton = document.getElementById('cambiarTema');

    //Leer la cookie del tema actual
    const temaGuardado = document.cookie.includes('theme=dark') ? 'dark' : 'light';
    aplicarTema(temaGuardado);

    //Cambiar tema al pulsar boton
    boton.addEventListener('click', () => {
        const nuevoTema = document.body.classList.contains('dark') ? 'light' : 'dark';
        aplicarTema(nuevoTema);
        document.cookie = `theme=${nuevoTema}; max-age=${60 * 60 * 24 * 30}`;

    });
}

//Aplicar tema al body
function aplicarTema(tema) {
    if (tema === 'dark') {
        document.body.classList.add('dark');

    } else {
        document.body.classList.remove('dark');
    }
}
