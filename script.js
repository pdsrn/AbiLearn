const dots = document.querySelectorAll('.dot');
let i = 0;
setInterval(() => {
  dots.forEach((d, idx) => d.style.opacity = idx <= i ? 1 : 0.2);
  i = (i + 1) % dots.length;
}, 350);

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
