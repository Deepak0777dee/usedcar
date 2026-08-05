const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = ['dashboard.html', 'inventory.html', 'bookings.html', 'inquiries.html', 'reports.html', 'users.html'];

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix the hamburger button: add type="button" and inline onclick as JS fallback
    // Old pattern: <button class="backoffice-menu-toggle btn btn-outline" ...>
    content = content.replace(
        /(<button class="backoffice-menu-toggle btn btn-outline")/g,
        '<button type="button" class="backoffice-menu-toggle btn btn-outline" onclick="(function(){ var s=document.getElementById(\'sidebar\'); var o=document.querySelector(\'.sidebar-overlay\'); if(s){ s.classList.toggle(\'open\'); if(o) o.style.display=s.classList.contains(\'open\')?\'block\':\'none\'; } })()"'
    );
    
    // Remove any old onclick that was already there to avoid duplicates
    // The pattern above replaces the opening tag and any existing onclick is inside the tag

    fs.writeFileSync(filePath, content);
    console.log(`Fixed hamburger in ${file}`);
});
console.log('Done.');
