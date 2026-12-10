// Los botones de "Para marcas" preseleccionan la colaboración en el formulario
document.querySelectorAll('[data-motivo]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const radio = document.querySelector(`input[name="motivo"][value="${btn.dataset.motivo}"]`);
    if (radio) radio.checked = true;
  });
});

// Formulario (Formspree)
const form = document.getElementById('ideas-form');
const status = form.querySelector('.form__status');
const submit = form.querySelector('button[type="submit"]');

function setStatus(text, type) {
  status.textContent = text;
  status.className = `form__status${type ? ` is-${type}` : ''}`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = form.elements.mensaje;
  if (!message.value.trim()) {
    setStatus('Cuéntame un poco más antes de enviar.', 'error');
    message.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  if (data._gotcha) return;
  data.mencion = form.elements.mencion.checked ? 'sí' : 'no';

  submit.disabled = true;
  setStatus('Enviando…');
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    form.reset();
    setStatus('¡Recibido! Gracias, lo leo en cuanto pueda.', 'ok');
  } catch {
    setStatus('No se ha podido enviar. Prueba otra vez o escríbeme por email.', 'error');
  } finally {
    submit.disabled = false;
  }
});

const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
