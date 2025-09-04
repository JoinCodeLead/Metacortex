// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Lluvia de código estilo Matrix
(function matrixRain() {
  const canvas = document.getElementById('matrixRain');
  const ctx = canvas.getContext('2d');
  let w, h, columns, drops, chars;

  function init() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const fontSize = 16;
    columns = Math.floor(w / fontSize);
    drops = new Array(columns).fill(1);
    chars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズヅブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    ctx.font = fontSize + 'px monospace';
  }
  function draw() {
    // Fondo translúcido para el trail
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, w, h);

    // Color depende del tema actual
    const style = getComputedStyle(document.body);
    const neon = style.getPropertyValue('--neon').trim();
    ctx.fillStyle = neon;

    for (let i = 0; i < drops.length; i++) {
      const text = chars.charAt(Math.floor(Math.random() * chars.length));
      const x = i * 16;
      const y = drops[i] * 16;
      ctx.fillText(text, x, y);

      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', init);
  init(); draw();
})();

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Toggle de tema general (botón header)
document.getElementById('themeToggle').addEventListener('click', () => {
  const b = document.body;
  if (b.classList.contains('theme-green')) b.className = 'theme-blue';
  else if (b.classList.contains('theme-blue')) b.className = 'theme-red';
  else b.className = 'theme-green';
});

// Píldora azul/roja (demo)
document.getElementById('bluePill').addEventListener('click', () => {
  document.body.className = 'theme-blue';
});
document.getElementById('redPill').addEventListener('click', () => {
  document.body.className = 'theme-red';
});

// Efecto sutil de glitch al pasar por títulos/paneles
document.querySelectorAll('.hover-glow, .section-title, .panel').forEach(el => {
  el.addEventListener('mouseenter', () => el.style.filter = 'drop-shadow(0 0 12px var(--neon))');
  el.addEventListener('mouseleave', () => el.style.filter = 'none');
});

// Consola: manejo de "envío"
const form = document.getElementById('consoleForm');
const output = document.getElementById('consoleOutput');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  const email = (data.get('email') || '').toString().trim();
  const message = (data.get('message') || '').toString().trim();

  // Validación simple
  if (!name || !email || !message) {
    output.textContent = '[[ ERROR ]] Complete todos los campos.';
    output.style.color = 'var(--red)';
    return;
  }

  // Simulación de envío
  const payload = {
    name, email, message,
    ts: new Date().toISOString()
  };

  output.style.color = 'var(--muted)';
  output.textContent =
`[[ OK ]] Mensaje encolado.
>> name: ${payload.name}
>> email: ${payload.email}
>> ts: ${payload.ts}

Gracias por contactar a Metacortex. Pronto recibirá una respuesta.`;

  // Reset visual
  form.reset();
});
