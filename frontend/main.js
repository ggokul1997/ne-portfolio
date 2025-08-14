// === Minimal site interactions ===

// Smooth-scroll for same-page links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form submit -> optional backend (Render/Railway).
// Set your deployed backend base URL here (e.g., https://your-api.onrender.com)
const BACKEND_URL = ''; // <= put your backend URL here if you deploy it

const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Sending…';

  const data = Object.fromEntries(new FormData(form).entries());

  if (!BACKEND_URL) {
    statusEl.textContent = 'No backend configured. Edit main.js and set BACKEND_URL to your API.';
    return;
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.ok) {
      statusEl.textContent = 'Thanks! I will get back to you shortly.';
      form.reset();
    } else {
      throw new Error(json.error || 'Unknown error');
    }
  } catch (err) {
    statusEl.textContent = `Failed to send: ${err.message}`;
  }
});
