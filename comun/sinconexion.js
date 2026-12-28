// Registro del service worker y botón «Llevarme la materia para estudiar sin conexión».
// En file:// no se hace nada: el ZIP sigue funcionando igual que antes.
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const script = document.currentScript;
  const base = script && script.dataset ? script.dataset.base || '' : '';

  function soportado() {
    return 'serviceWorker' in navigator &&
      (location.protocol === 'http:' || location.protocol === 'https:');
  }

  function raiz() {
    return new URL(base || './', location.href).href;
  }

  // La galería indica su página en data-pagina; una materia, en data-entrega.
  function hrefMateria(boton) {
    if (boton && boton.dataset.pagina) return boton.dataset.pagina;
    const fuente = document.querySelector('script[data-entrega]');
    if (fuente && fuente.dataset.entrega) return fuente.dataset.entrega;
    if (document.body && document.body.classList.contains('pagina-materia')) {
      const ruta = location.pathname.replace(/^\/+/, '');
      return ruta.endsWith('/') ? ruta + 'index.html' : ruta;
    }
    return '';
  }

  function registrar() {
    return navigator.serviceWorker.register(new URL('sw.js', raiz()).href, {scope: raiz()});
  }

  function pedir(mensaje, onProgreso) {
    return new Promise((resolve, reject) => {
      navigator.serviceWorker.ready.then(registro => {
        const worker = registro.active || navigator.serviceWorker.controller;
        if (!worker) {
          reject(new Error('Sin service worker activo'));
          return;
        }
        const canal = new MessageChannel();
        const limite = setTimeout(() => {
          canal.port1.close();
          reject(new Error('Tiempo de espera agotado'));
        }, 60000);
        canal.port1.onmessage = evento => {
          const datos = evento.data || {};
          if (datos.tipo === 'progreso-materia') {
            if (onProgreso) onProgreso(datos);
            return;
          }
          clearTimeout(limite);
          canal.port1.close();
          resolve(datos);
        };
        try {
          worker.postMessage(mensaje, [canal.port2]);
        } catch (error) {
          clearTimeout(limite);
          canal.port1.close();
          reject(error);
        }
      }).catch(reject);
    });
  }

  function iniciar() {
    const boton = document.querySelector('.guardar-materia');
    const estado = document.querySelector('.estado-guardado');
    const etiqueta = (boton && boton.dataset.etiqueta) || 'Llevarme la materia para estudiar sin conexión';
    const guardado = (boton && boton.dataset.guardado) || 'La materia está guardada para estudiar sin conexión.';
    const ponerBoton = texto => {
      if (!boton) return;
      const span = boton.querySelector('span');
      if (span) span.textContent = texto;
      else boton.textContent = texto;
    };
    const ponerEstado = texto => {
      if (estado) estado.textContent = texto;
    };
    if (!soportado()) {
      if (boton) boton.hidden = true;
      return;
    }
    const registro = registrar();
    if (!boton) {
      registro.catch(() => {});
      return;
    }
    const href = hrefMateria(boton);
    const activar = () => {
      boton.hidden = false;
      if (!href) return;
      pedir({tipo: 'estado-materia', href}).then(datos => {
        if (datos && datos.guardada) ponerBoton('Disponible sin conexión ✓');
      }).catch(() => {});
    };
    // Sin red, register() falla al buscar un sw.js nuevo aunque ya haya uno activo:
    // la interfaz depende del registro existente, no de esa comprobación.
    registro.catch(() => {});
    navigator.serviceWorker.getRegistration().then(reg => {
      if (reg && reg.active) return activar();
      return registro.then(() => navigator.serviceWorker.ready).then(activar);
    }).catch(() => {
      boton.hidden = true;
    });
    if (!href) return;
    boton.addEventListener('click', () => {
      if (boton.disabled) return;
      boton.disabled = true;
      ponerBoton('Guardando…');
      ponerEstado('Guardando…');
      pedir({tipo: 'guardar-materia', href}, datos => {
        if (datos && datos.total) ponerEstado('Guardando… ' + datos.hechos + ' de ' + datos.total);
      }).then(datos => {
        boton.disabled = false;
        if (datos && datos.ok) {
          ponerBoton('Disponible sin conexión ✓');
          ponerEstado(guardado);
        } else {
          ponerBoton(etiqueta);
          ponerEstado('No se ha podido guardar. Inténtalo con conexión.');
        }
      }).catch(() => {
        boton.disabled = false;
        ponerBoton(etiqueta);
        ponerEstado('No se ha podido guardar. Inténtalo con conexión.');
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
