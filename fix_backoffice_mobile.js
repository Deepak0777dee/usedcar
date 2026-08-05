const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const backofficeFiles = ['dashboard.html', 'inventory.html', 'bookings.html', 'inquiries.html', 'reports.html', 'users.html'];

backofficeFiles.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Add user-email div below user-role if not exists
    if (!content.includes('id="user-email"')) {
        content = content.replace(/(<div id="user-role"[\s\S]*?<\/div>)/, '$1\n            <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.2rem; word-break:break-all;" id="user-email"></div>');
    }

    // 2. Add hamburger toggle in topbar if not exists
    if (!content.includes('backoffice-menu-toggle')) {
        content = content.replace(/(<div class="topbar">)/, '$1\n        <button class="btn btn-outline backoffice-menu-toggle" onclick="document.querySelector(\'.sidebar\').classList.toggle(\'open\')" style="padding:0.5rem; margin-right:auto; border:none; background:transparent; color:var(--text-primary);"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>');
    }

    fs.writeFileSync(filePath, content);
});

// Update backoffice.js to populate email
const jsPath = path.join(dir, 'js', 'backoffice.js');
let jsContent = fs.readFileSync(jsPath, 'utf8');
if (!jsContent.includes("user-email")) {
    jsContent = jsContent.replace(/const avatarEl = document\.getElementById\('user-avatar'\);/, "const avatarEl = document.getElementById('user-avatar');\n  const emailEl = document.getElementById('user-email');");
    jsContent = jsContent.replace(/if \(avatarEl\).+;/, "$&\n  if (emailEl) emailEl.textContent = user.email;");
    fs.writeFileSync(jsPath, jsContent);
}

// Re-write backoffice.css media query
const cssPath = path.join(dir, 'css', 'backoffice.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

if (!cssContent.includes('.backoffice-menu-toggle')) {
    cssContent = cssContent.replace(/@media \(max-width: 768px\)/, ".backoffice-menu-toggle { display: none; }\n\n@media (max-width: 768px)");
}

const mediaQueryRegex = /@media \(max-width: 768px\) \{[\s\S]*$/;
cssContent = cssContent.replace(mediaQueryRegex, `@media (max-width: 768px) {
  .backoffice-menu-toggle { display: block; }
  .sidebar {
    transform: translateX(-100%);
    width: 280px;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    bottom: auto;
    border-right: 1px solid var(--border);
    border-top: none;
    flex-direction: column;
    z-index: 1000;
    padding: 0;
    transition: transform 0.3s ease;
  }
  .sidebar.open {
    transform: translateX(0);
  }
  .sidebar-header, .sidebar-footer {
    display: flex;
  }
  .sidebar-nav {
    flex-direction: column;
    padding: 1.5rem 1rem;
    overflow-x: hidden;
    overflow-y: auto;
    justify-content: flex-start;
    align-items: stretch;
  }
  .sidebar-link {
    flex-direction: row;
    padding: 0.75rem 1rem;
    font-size: 1rem;
    border-radius: var(--radius);
    text-align: left;
    white-space: normal;
  }
  .sidebar-link svg {
    width: 20px;
    height: 20px;
  }
  .main-content {
    margin-left: 0;
    padding: 1rem;
    padding-bottom: 2rem;
  }
  .topbar {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }
  .page-title {
    font-size: 1.4rem;
  }
  .dashboard-stats {
    grid-template-columns: 1fr;
  }
}`);

fs.writeFileSync(cssPath, cssContent);
console.log("Backoffice mobile layout updated.");
