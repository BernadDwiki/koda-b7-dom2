// ── Dummy credentials ──
const VALID_USER = { username: 'admin', password: 'admin123' };

// ── Redirect jika sudah login ──
window.addEventListener('DOMContentLoaded', () => {
  const savedUser = localStorage.getItem('loggedInUser');
  if (savedUser) {
    window.location.href = '../pages/minitask4-home.html';
  }
});

// ── Handle Login ──
function handleLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const pwdError = document.getElementById('password-error');
  const loginError = document.getElementById('login-error');

  // Reset errors
  pwdError.classList.remove('show');
  loginError.classList.remove('show');

  // Validasi panjang password
  if (password.length < 8) {
    pwdError.classList.add('show');
    return;
  }

  // Validasi kredensial
  if (username === VALID_USER.username && password === VALID_USER.password) {
    localStorage.setItem('loggedInUser', JSON.stringify({ username }));
    window.location.href = '../pages/minitask4-home.html';
  } else {
    loginError.classList.add('show');
  }
}

// Enter key support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleLogin();
});