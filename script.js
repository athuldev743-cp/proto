// ------------------- Hamburger Menu -------------------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active'); // For animated X
  navLinks.classList.toggle('active');  // Show/hide menu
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
      size: Math.random() * 2 + 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });
    requestAnimationFrame(animate);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
}

// ------------------- Initialize Particles -------------------
// Make sure you have <canvas id="digital-particles"></canvas> etc. in HTML
initParticles("#digital-particles", "#ff6f61");      // Hero
initParticles(".particles-about", "#fffc00");        // About
initParticles(".particles-magazine", "#ff9472");    // Magazine
initParticles(".particles-services", "#ff00ff");    // Services
initParticles(".particles-feedback", "#00ffff");    // Feedback
initParticles(".particles-contact", "#ffcc33");     // Contact
