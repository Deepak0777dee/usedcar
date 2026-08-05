// Mock RBAC and Auth Logic

function checkAuth() {
  const user = JSON.parse(localStorage.getItem('usedcar_user'));
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  
  // Apply role classes for UI hiding (admin-only)
  document.body.classList.add(`role-${user.role.toLowerCase()}`);

  // Update UI with user info
  const nameEl = document.getElementById('user-name');
  const roleEl = document.getElementById('user-role');
  const avatarEl = document.getElementById('user-avatar');
  const emailEl = document.getElementById('user-email');
  
  if (nameEl) nameEl.textContent = user.name;
  if (roleEl) roleEl.textContent = user.role;
  if (avatarEl) avatarEl.textContent = user.name.charAt(0).toUpperCase();
  if (emailEl) emailEl.textContent = user.email;

  // Route protection (mock)
  const currentPage = window.location.pathname.split('/').pop();
  if (currentPage === 'users.html' && user.role !== 'Admin') {
    window.location.href = 'dashboard.html'; // Redirect unauthorized
  }
}

function doLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const name = email.split('@')[0];
  
  // Just taking role from radio buttons for mock purposes
  const role = document.querySelector('input[name="role"]:checked')?.value || 'Staff';
  
  const user = {
    name: name.charAt(0).toUpperCase() + name.slice(1),
    email: email,
    role: role
  };
  
  localStorage.setItem('usedcar_user', JSON.stringify(user));
  window.location.href = 'dashboard.html';
}

function logout() {
  localStorage.removeItem('usedcar_user');
  window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {
  // If we are on a backoffice page (not login/signup), check auth
  const page = window.location.pathname.split('/').pop();
  if (page && !['login.html', 'signup.html', 'index.html', 'cars.html', 'benefits.html', 'sustainability.html', 'contact.html', '404.html', ''].includes(page)) {
    checkAuth();
  }
  
  // Active state for sidebar
  const links = document.querySelectorAll('.sidebar-link');
  links.forEach(link => {
    if (link.getAttribute('href') === page) {
      link.classList.add('active');
    }
  });

  // Mobile sidebar overlay handling
  const sidebar = document.getElementById('sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const hamburger = document.getElementById('hamburger-btn');
  
  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.style.display = 'block';
  }
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.style.display = 'none';
  }
  
  if (hamburger) hamburger.addEventListener('click', () => {
    sidebar && sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  });
  if (overlay) overlay.addEventListener('click', closeSidebar);
});
