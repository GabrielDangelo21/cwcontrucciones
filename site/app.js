// Cuenta los clics de contacto solo si GoatCounter esta activado (ver index.html).
document.addEventListener('click', e => {
  const a = e.target.closest('[data-clic]');
  if (a && window.goatcounter?.count) window.goatcounter.count({ path: 'clic-' + a.dataset.clic, event: true });
});

// La barra del movil aparece cuando no hay otro boton de WhatsApp a la vista.
const barra = document.querySelector('.barra');
const aLaVista = new Set();
const ojo = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? aLaVista.add(e.target) : aLaVista.delete(e.target));
  barra.classList.toggle('visible', aLaVista.size === 0);
});
document.querySelectorAll('main .boton, .pie').forEach(b => ojo.observe(b));

// Fotos grandes de cada obra.
const visor = document.querySelector('.visor');
const fotos = visor.querySelector('.visor-fotos');
document.querySelectorAll('.obra').forEach(b => b.addEventListener('click', () => {
  visor.querySelector('h2').textContent = b.querySelector('strong').textContent;
  fotos.replaceChildren(...[...b.querySelectorAll('img')].map(i => {
    const n = new Image(); n.src = i.src; n.alt = i.alt; return n;
  }));
  visor.showModal();
  visor.scrollTop = 0;
}));
visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
