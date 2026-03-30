// Jika sudah login, tampilkan tombol "Ke Dashboard" di navbar
window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('loggedInUser');
  const navBtn = document.querySelector('.nav-login-btn');

  if (savedUser && navBtn) {
    const user = JSON.parse(savedUser);
    navBtn.textContent = `Dashboard (${user.username}) →`;
    navBtn.href = 'home.html';
  }

  // Scroll reveal sederhana untuk feat-card & flow-step
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.feat-card, .flow-step').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
    observer.observe(el);
  });
});