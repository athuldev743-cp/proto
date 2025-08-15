// ------------------- Hamburger Menu -------------------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active'); // Hamburger X animation
  navLinks.classList.toggle('active');  // Slide-in menu
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links li a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ------------------- Digital Particles Everywhere -------------------
function initParticles(canvasSelector, color="#fffc00") {
  const canvas = document.querySelector(canvasSelector);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;

  const particles = [];
  const particleCount = 80;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const rect = canvas.getBoundingClientRect();
    const visible = rect.bottom > 0 && rect.top < window.innerHeight;

    particles.forEach(p => {
      if (visible) {
        // Move particles
        p.x += p.vx;
        p.y += p.vy;

        // Bounce edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hexToRgb(color)},${p.opacity})`;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
}

// ------------------- Helper: Hex to RGB -------------------
function hexToRgb(hex) {
  hex = hex.replace('#','');
  const bigint = parseInt(hex,16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r},${g},${b}`;
}

// ------------------- Initialize Particles -------------------
// Hero
initParticles("#digital-particles", "#ff6f61");
// About
initParticles(".particles-about", "#fffc00");
// Magazine
initParticles(".particles-magazine", "#ff9472");
// Services
initParticles(".particles-services", "#ff00ff");
// Feedback
initParticles(".particles-feedback", "#00ffff");
// Contact
initParticles(".particles-contact", "#ffcc33");
