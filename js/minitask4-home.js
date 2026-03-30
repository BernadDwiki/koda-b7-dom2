// ── Cek localStorage, redirect ke login jika tidak ada data ──
window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('loggedInUser');

  if (!savedUser) {
    window.location.href = '../pages/minitask4-login.html';
    return;
  }

  const user = JSON.parse(savedUser);
  const initial = user.username.charAt(0).toUpperCase();

  document.getElementById('avatar-initial').textContent = initial;
  document.getElementById('header-username').textContent = user.username;
  document.getElementById('welcome-name').textContent = user.username;
});

// ── Handle Logout ──
function handleLogout() {
  localStorage.removeItem('loggedInUser');
  window.location.href = '../pages/minitask4-login.html';
}