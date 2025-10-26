const form = document.getElementById('mensajeForm');
const resultados = document.getElementById('resultados');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const mensaje = document.getElementById('mensaje').value;
  resultados.innerHTML = `Tu mensaje: ${mensaje}`;
  form.reset();
});
