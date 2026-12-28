// Visor de la galería. Sin JavaScript cada cuadro enlaza a su imagen.
(function () {
  const visor = document.querySelector('.visor');
  const obras = [...document.querySelectorAll('[data-obra]')];
  if (!visor || !visor.showModal || !obras.length) return;
  const imagen = visor.querySelector('img');
  const titulo = visor.querySelector('h2');
  const cuenta = visor.querySelector('.visor-cuenta');
  const pasos = {ArrowLeft: -1, ArrowRight: 1};
  let actual = 0;

  function mostrar(indice) {
    actual = (indice + obras.length) % obras.length;
    const obra = obras[actual];
    imagen.src = obra.href;
    imagen.alt = obra.querySelector('img').alt;
    titulo.textContent = obra.querySelector('.obra-titulo').textContent;
    cuenta.textContent = (actual + 1) + ' de ' + obras.length;
  }

  obras.forEach((obra, indice) => obra.addEventListener('click', evento => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    mostrar(indice);
    visor.showModal();
  }));
  visor.addEventListener('click', evento => {
    const boton = evento.target.closest('[data-visor]');
    if (evento.target === visor || (boton && boton.dataset.visor === 'cerrar')) visor.close();
    else if (boton) mostrar(actual + Number(boton.dataset.visor));
  });
  visor.addEventListener('keydown', evento => {
    if (pasos[evento.code]) mostrar(actual + pasos[evento.code]);
  });
  // Al cerrar, el foco va al último cuadro visto.
  visor.addEventListener('close', () => obras[actual].focus());
})();
