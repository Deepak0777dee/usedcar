const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') || f.endsWith('.css'));

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace minmax(XXXpx, 1fr) with minmax(min(100%, XXXpx), 1fr) to prevent mobile overflow
    const newContent = content.replace(/minmax\((\d+px),\s*1fr\)/g, 'minmax(min(100%, $1), 1fr)');
    
    if (newContent !== content) {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated ${file}`);
    }
});
console.log("Grid overflow fixed successfully.");
