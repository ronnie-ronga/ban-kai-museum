// Login: any non-empty email & password works
function login() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (email && password) {
    localStorage.setItem('isLoggedIn', 'true');
    window.location.href = 'login.html';
  } else {
    alert('Please enter both email and password.');
  }
}

// Logout
function logout() {
  localStorage.removeItem('isLoggedIn');
  window.location.href = 'login.html';
}