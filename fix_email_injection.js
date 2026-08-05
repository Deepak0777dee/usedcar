const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const backofficeFiles = ['dashboard.html', 'inventory.html', 'bookings.html', 'inquiries.html', 'reports.html', 'users.html'];

backofficeFiles.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix regex to correctly match the user-role div regardless of attribute order
    const roleRegex = /(<div[^>]*id="user-role"[^>]*>.*?<\/div>)/;
    if (!content.includes('id="user-email"')) {
        content = content.replace(roleRegex, '$1\n            <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.2rem; word-break:break-all;" id="user-email"></div>');
        fs.writeFileSync(filePath, content);
        console.log(`Added email to ${file}`);
    }
});
