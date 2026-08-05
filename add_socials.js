const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = ['index.html', 'cars.html', 'benefits.html', 'sustainability.html', 'contact.html'];

const socialHTML = `          <div class="social-icons" style="display:flex; gap:1rem; margin-top:1.5rem;">
            <a href="404.html" aria-label="Facebook"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.81l.39-4h-4.2V7a1 1 0 011-1h3z"></path></svg></a>
            <a href="404.html" aria-label="Twitter"><svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg></a>
            <a href="404.html" aria-label="Instagram"><svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
          </div>
        </div>`;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Make sure we only insert if not already there
    if (!content.includes('class="social-icons"')) {
        const target = '<p>We redefine the used car buying experience with uncompromising quality, transparency, and premium service.</p>\n        </div>';
        const targetAlternative = '<p style="margin-bottom: 1.5rem;">We redefine the used car buying experience with uncompromising quality, transparency, and premium service.</p>\n        </div>';
        
        if (content.includes(target)) {
            content = content.replace(target, '<p>We redefine the used car buying experience with uncompromising quality, transparency, and premium service.</p>\n' + socialHTML);
        } else if (content.includes(targetAlternative)) {
            content = content.replace(targetAlternative, '<p style="margin-bottom: 1.5rem;">We redefine the used car buying experience with uncompromising quality, transparency, and premium service.</p>\n' + socialHTML);
        } else {
             // Fallback regex approach if spacing differs
             content = content.replace(/(<p>We redefine.*?<\/p>\s*)<\/div>/i, '$1' + socialHTML);
        }
        
        fs.writeFileSync(filePath, content);
        console.log(`Updated footer in ${file}`);
    }
});
console.log('Done.');
