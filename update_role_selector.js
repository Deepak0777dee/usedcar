const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = ['login.html', 'signup.html'];

const oldHtml = `        <!-- Role Selection Mock -->
        <div class="form-group" style="display:flex; gap:1rem; margin-bottom: 2rem; justify-content:center;">
          <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
            <input type="radio" name="role" value="Admin" checked> Admin
          </label>
          <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
            <input type="radio" name="role" value="Staff"> Staff
          </label>
        </div>`;

const newHtml = `        <!-- Role Selection Mock -->
        <div class="role-selector form-group" style="margin-bottom: 2rem;">
          <input type="radio" id="role-admin" name="role" value="Admin" checked>
          <label for="role-admin">Admin</label>
          <input type="radio" id="role-staff" name="role" value="Staff">
          <label for="role-staff">Staff</label>
        </div>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        if (content.includes(oldHtml)) {
            content = content.replace(oldHtml, newHtml);
            fs.writeFileSync(filePath, content);
            console.log(`Updated role selector in ${file}`);
        } else {
            console.log(`Could not find old HTML in ${file}`);
        }
    }
});

console.log('Done.');
