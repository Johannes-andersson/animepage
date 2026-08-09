const navbar = document.getElementById('navbar');
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

if (burger) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}
