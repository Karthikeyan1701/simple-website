const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.onclick = () => {
  navLinks.classList.toggle('active');
};

const reveals = document.querySelectorAll('.reveal');

function reveal() {
  reveals.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    const visible = window.innerHeight - 150;

    if (top < visible) {
      section.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
reveal();

const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});

topBtn.onclick = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
});
