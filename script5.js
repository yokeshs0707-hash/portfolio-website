const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

// Close the menu after tapping a link
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

const form = document.getElementById('contact-form');
const statusMsg = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  statusMsg.classList.remove('hidden', 'text-emerald-600', 'text-red-600');

  if (form.checkValidity()) {
    statusMsg.textContent = 'Thanks! Your message has been noted (demo form).';
    statusMsg.classList.add('text-emerald-600');
    form.reset();
  } else {
    statusMsg.textContent = 'Please fill in all fields with a valid email.';
    statusMsg.classList.add('text-red-600');
  }
});