// Example: Smooth scroll for navbar links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href');
    if (target === "#") return;
    document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
  });
});
// Particle Background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.color = `rgba(99, 102, 241, ${Math.random()})`; // soft purple
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}


function initParticles() {
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

initParticles();
animateParticles();

// Navbar shrink on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.height = '70px';
    navbar.style.boxShadow = '0 8px 25px rgba(0,0,0,0.6)';
  } else {
    navbar.style.height = '90px';
    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
  }
});


document.getElementById("contact-form").addEventListener("submit", function(e) { 
  e.preventDefault();

  document.querySelector(".loading").style.display = "inline";
  document.querySelector(".error-message").style.display = "none";
  document.querySelector(".sent-message").style.display = "none";

  let formData = new FormData(this);

  fetch("https://script.google.com/macros/s/AKfycbzI8L_lOC7vPJu-vDDfWGxqJQopVelWblZ1CuGFEJtoft52EH53exoAQcgM8bpemQO1/exec", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    document.querySelector(".loading").style.display = "none";
    document.querySelector(".sent-message").style.display = "inline";
    this.reset();
  })
  .catch(err => {
    document.querySelector(".loading").style.display = "none";
    document.querySelector(".error-message").innerText = "Error: " + err;
    document.querySelector(".error-message").style.display = "inline";
  });
});

const hamburgerBtn = document.getElementById("hamburgerBtn");
const sidebar = document.getElementById("sidebarMenu");
const overlay = document.getElementById("overlay");

hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active");
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});



