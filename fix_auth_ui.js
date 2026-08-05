const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';

// 1. Update signup.html to add role selection
const signupPath = path.join(dir, 'signup.html');
if (fs.existsSync(signupPath)) {
    let content = fs.readFileSync(signupPath, 'utf8');
    
    // Check if role selection is already there
    if (!content.includes('name="role"')) {
        const insertRole = `
        <!-- Role Selection Mock -->
        <div class="form-group" style="display:flex; gap:1rem; margin-bottom: 2rem; justify-content:center;">
          <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
            <input type="radio" name="role" value="Admin" checked> Admin
          </label>
          <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
            <input type="radio" name="role" value="Staff"> Staff
          </label>
        </div>
`;
        // Insert right after the form opening tag
        content = content.replace(/(<form class="auth-form"[^>]*>)/, `$1${insertRole}`);
        fs.writeFileSync(signupPath, content);
        console.log('Added role selection to signup.html');
    }
}

// 2. Update password fields in both login and signup to have the toggle eye
const files = ['login.html', 'signup.html'];

const toggleScript = `onclick="const input = this.previousElementSibling; const type = input.getAttribute('type') === 'password' ? 'text' : 'password'; input.setAttribute('type', type); this.innerHTML = type === 'password' ? '<svg width=\\'20\\' height=\\'20\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\' viewBox=\\'0 0 24 24\\'><path d=\\'M15 12a3 3 0 11-6 0 3 3 0 016 0z\\'></path><path d=\\'M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z\\'></path></svg>' : '<svg width=\\'20\\' height=\\'20\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\' viewBox=\\'0 0 24 24\\'><path stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\' d=\\'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21\\'></path></svg>';"`;

const buttonHtml = `<button type="button" ${toggleScript} style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: transparent; border: none; color: var(--text-secondary); cursor: pointer; padding: 0; display:flex; align-items:center; justify-content:center;"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Find all standard password inputs that aren't already wrapped
        // Matches <input type="password" ... >
        // We will replace it with the div wrapper + input + button
        
        let changed = false;
        
        // This regex looks for an input with type="password", capturing the whole tag
        // It ensures it doesn't match if it's already inside a relative div (basic check)
        const regex = /(<input[^>]*type="password"[^>]*>)(?!\s*<button type="button")/g;
        
        content = content.replace(regex, (match) => {
            changed = true;
            return `<div style="position: relative;">\n            ${match}\n            ${buttonHtml}\n          </div>`;
        });
        
        if (changed) {
            fs.writeFileSync(filePath, content);
            console.log(`Updated password fields in ${file}`);
        }
    }
});

console.log('Done.');
