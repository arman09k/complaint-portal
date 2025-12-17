const form = document.getElementById('loginForm');
const msg = document.getElementById('loginMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = form.email.value;
  const password = form.password.value;

  try {
    const res = await fetch('http://localhost:5000/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok && data.token) {
      localStorage.setItem('token', data.token);
      window.location.href = 'admin.html';
    } else {
      msg.textContent = data.error || "Login failed.";
      msg.style.color = "red";
    }
  } catch (err) {
    msg.textContent = "Server error.";
    msg.style.color = "red";
  }
});
