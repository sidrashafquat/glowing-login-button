// ✅ Toggle Login/Register
function toggleForm() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  loginForm.classList.toggle("active");
  registerForm.classList.toggle("active");
}

// 🌌 Stars Background Animation
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
const numStars = 200;

// Resize canvas
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Create stars
for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 2,   // ⭐ 2–4px
    speed: Math.random() * 1 + 0.5, // ⭐ faster fall
  });
}

// Animate stars
function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

    // ⭐ glowing white star
    ctx.fillStyle = "white";
    ctx.shadowColor = "white";
    ctx.shadowBlur = 12;

    ctx.fill();

    ctx.shadowBlur = 0;

    // move star down
    star.y += star.speed;

    // reset star when out of view
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateStars);
}

animateStars();
