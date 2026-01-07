document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent! We'll contact you shortly.");
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))
      ?.scrollIntoView({behavior:'smooth'});
  });
});

const boxes = document.querySelectorAll('.box, .price-card, .testimonial-box');

window.addEventListener('scroll', () => {
  boxes.forEach(box => {
    const pos = box.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      box.style.opacity = 1;
      box.style.transform = 'translateY(0)';
    }
  });
});
