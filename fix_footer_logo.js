const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const oldHtml = '<img src="images/logo-stackly.webp" alt="Premium Used Cars" style="height:40px; margin-bottom:1rem;">';
const newHtml = '<a href="index.html" style="display:inline-block;"><img src="images/logo-stackly.webp" alt="Premium Used Cars" style="height:40px; margin-bottom:1rem;"></a>';

let updatedCount = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Make sure we only replace it in the footer-brand div context to avoid breaking anything else, 
    // although this specific inline style string is only used in the footer.
    if (content.includes(oldHtml)) {
        content = content.replace(oldHtml, newHtml);
        fs.writeFileSync(filePath, content);
        console.log(`Wrapped footer logo in ${file}`);
        updatedCount++;
    }
});

console.log(`Done. Updated ${updatedCount} files.`);
