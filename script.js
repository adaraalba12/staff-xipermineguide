/* ==========================
   Xipermine - Staff Guide
   Script Oficial
   ========================== */

// Scroll suave al hacer clic en el menú
document.querySelectorAll('.navbar a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Resaltar sección activa en el menú
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Botón volver arriba
const btnTop = document.createElement('button');
btnTop.id = 'btn-top';
btnTop.innerHTML = '↑';
document.body.appendChild(btnTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    btnTop.style.display = 'block';
  } else {
    btnTop.style.display = 'none';
  }
});

btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Acordeón para preguntas frecuentes
const toggles = document.querySelectorAll('.accordion-toggle');
toggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const panel = toggle.nextElementSibling;
    const isOpen = panel.style.maxHeight;

    document.querySelectorAll('.accordion-panel').forEach(p => p.style.maxHeight = null);

    if (!isOpen) {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

// Botón copiar comando en bloques <pre>
document.querySelectorAll('pre').forEach(block => {
  const copyBtn = document.createElement('button');
  copyBtn.innerText = 'Copiar';
  copyBtn.classList.add('copy-btn');
  block.appendChild(copyBtn);

  copyBtn.addEventListener('click', () => {
    const code = block.innerText.replace('Copiar', '').trim();
    navigator.clipboard.writeText(code);
    copyBtn.innerText = '¡Copiado!';
    setTimeout(() => copyBtn.innerText = 'Copiar', 2000);
  });
});

// Animación fade-in al hacer scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(section => {
  section.classList.add('fade-hidden');
  observer.observe(section);
});
