// ------------------- Navbar Hamburger -------------------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// ------------------- Global Particles -------------------
const canvas = document.getElementById('global-particles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 120;

// Create particles
for (let i=0;i<particleCount;i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    radius: Math.random()*2+1,
    dx: (Math.random()-0.5)*0.5,
    dy: (Math.random()-0.5)*0.5
  });
}

// Animate particles with connecting lines
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  
  for(let i=0;i<particles.length;i++){
    const p = particles[i];
    p.x += p.dx;
    p.y += p.dy;

    if(p.x<0)p.x=canvas.width;
    if(p.x>canvas.width)p.x=0;
    if(p.y<0)p.y=canvas.height;
    if(p.y>canvas.height)p.y=0;

    // Draw particle
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
    ctx.fillStyle = 'rgba(0,255,255,0.2)';
    ctx.fill();

    // Draw lines between nearby particles
    for(let j=i+1;j<particles.length;j++){
      const p2 = particles[j];
      const dist = Math.hypot(p.x-p2.x, p.y-p2.y);
      if(dist<100){
        ctx.beginPath();
        ctx.moveTo(p.x,p.y);
        ctx.lineTo(p2.x,p2.y);
        ctx.strokeStyle='rgba(0,255,255,0.05)';
        ctx.lineWidth=1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}

animate();

// Resize canvas
window.addEventListener('resize',()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
