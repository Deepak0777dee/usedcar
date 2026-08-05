const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = ['dashboard.html', 'inventory.html', 'bookings.html', 'inquiries.html', 'reports.html', 'users.html'];

const cleanBtn = `<button type="button" class="backoffice-menu-toggle" id="hamburger-btn" style="padding:0.4rem 0.5rem; border:none; background:transparent; color:var(--text-primary); cursor:pointer;"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Remove the entire messy button with a simple string-based approach
    // Find the button start and end
    const btnStart = content.indexOf('<button type="button" class="backoffice-menu-toggle btn btn-outline"');
    const btnEnd = content.indexOf('</button>', btnStart) + '</button>'.length;
    
    if (btnStart !== -1 && btnEnd > btnStart) {
        content = content.substring(0, btnStart) + cleanBtn + content.substring(btnEnd);
        fs.writeFileSync(filePath, content);
        console.log(`Fixed hamburger in ${file}`);
    } else {
        console.log(`No button found in ${file}`);
    }
});

console.log('Done.');
