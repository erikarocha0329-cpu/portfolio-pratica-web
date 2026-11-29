const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  document.getElementById('formMsg').textContent =
    'Mensagem demonstrativa enviada! (Este formulário não envia dados para um servidor.)';

  event.target.reset();
});
