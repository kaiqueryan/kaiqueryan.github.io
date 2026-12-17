const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = Array.from({ length: 24 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.2,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -Math.random() * 0.28 - 0.05,
    a: Math.random() * 0.5 + 0.15
  }));
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) {
      p.y = canvas.height + 10;
      p.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(198, 59, 67, ${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  resize();
  createParticles();
});

resize();
createParticles();
animate();

const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll("nav a")];

function updateActiveLink() {
  const activationPoint = window.innerHeight * 0.32;
  let activeSection = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top > activationPoint) break;
    activeSection = section;
  }

  links.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeSection.id}`);
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
window.addEventListener("hashchange", updateActiveLink);
updateActiveLink();
