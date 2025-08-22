// Navbar background change on scroll
const navbar = document.getElementById('navbar');
const navLinks = navbar.querySelectorAll('a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetID = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});


const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.3
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const navActiveLink = document.querySelector(`nav ul li a[href="#${id}"]`);

    if (entry.isIntersecting) {
      
      entry.target.classList.add('fade-in');

      
      navLinks.forEach(link => link.classList.remove('active'));
      if(navActiveLink) navActiveLink.classList.add('active');
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

