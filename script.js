// script.js

// Cursor trail
document.addEventListener('DOMContentLoaded', () => {
  const trail = document.createElement('div');
  trail.classList.add('cursor-trail');
  document.body.appendChild(trail);

  let x = 0, y = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
  });

  function animateTrail() {
    trailX += (x - trailX) / 5;
    trailY += (y - trailY) / 5;
    trail.style.left = trailX - 6 + 'px';
    trail.style.top = trailY - 6 + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Smooth scroll for nav
  window.showSection = function(id) {
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.showDashboard = function() {
    // Show loading screen
    const loading = document.getElementById('loading');
    if (loading) {
      loading.style.opacity = '1';
      loading.style.visibility = 'visible';
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1200);
    } else {
      window.location.href = 'dashboard.html';
    }
  }

  // Modal
  window.openModal = function(course = '') {
    window.selectedCourse = course;
    document.getElementById('modalTitle').textContent = course ? `Запись на: ${course}` : 'Регистрация';
    document.getElementById('registerModal').style.display = 'flex';
  }

  window.closeModal = function() {
    document.getElementById('registerModal').style.display = 'none';
  }

  document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    // Confetti effect (simple version)
    alert(`✅ Успешно! Вы записаны на курс: ${window.selectedCourse || 'вводный урок'}.\n\nВ реальном проекте вы перешли бы в личный кабинет.`);
    window.showDashboard();
    this.reset();
  });

  window.onclick = function(event) {
    const modal = document.getElementById('registerModal');
    if (modal && event.target === modal) window.closeModal();
  }

  // Live student counter
  const counter = document.getElementById('studentCounter');
  if (counter) {
    let count = 27000;
    const target = 27342;
    const timer = setInterval(() => {
      if (count < target) {
        count++;
        counter.textContent = count.toLocaleString() + '+';
      } else {
        clearInterval(timer);
      }
    }, 50);
  }
});