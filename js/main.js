const botonMenu = document.querySelector('#botonMenu');
const menu = document.querySelector('#menu');

botonMenu.addEventListener('click', () => {
    const abierto =  menu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
});

const NUMERO = "51901234567"; 
const formulario = document.querySelector('#formulario');
const aviso = document.querySelector('#aviso');

//const inputTelefono = document.querySelector('#telefono');



formulario.addEventListener('submit', (event) => {
    event.preventDefault();
    const nombre = document.querySelector('#nombre').value.trim();
    const correo = document.querySelector('#email').value.trim();
    const telefono = document.querySelector('#telefono').value.trim();
    const mensaje = document.querySelector('#mensaje').value.trim();


    if (nombre === '' || correo=='' || mensaje === ''|| telefono === '') {
        aviso.textContent = 'Por favor, complete todos los campos obligatorios.';
        return;
    }

    if(!/^9\d{8}$/.test(telefono)) {
        aviso.textContent = 'Por favor, ingrese un número de teléfono válido (9 dígitos).';
        return;
    }

    const texto = `Hola, mi nombre es ${nombre}. ${mensaje} Mi correo es ${correo}.`;
    window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`, '_blank');
    aviso.textContent = 'abriendo WhatsApp...';

    formulario.reset();
});