const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const replacements = [
    { from: /padding: 8rem 0;/g, to: 'padding: 4rem 0;' },
    { from: /padding: 10rem 0;/g, to: 'padding: 5rem 0;' },
    { from: /padding: 6rem 0 10rem;/g, to: 'padding: 4rem 0 5rem;' },
    { from: /padding: 12rem 0 4rem;/g, to: 'padding: 8rem 0 3rem;' },
    { from: /padding: 4rem 0 8rem;/g, to: 'padding: 3rem 0 4rem;' },
    { from: /margin-bottom:4rem;/g, to: 'margin-bottom:2.5rem;' },
    { from: /margin-bottom: 4rem;/g, to: 'margin-bottom: 2.5rem;' },
    { from: /gap: 4rem;/g, to: 'gap: 2.5rem;' },
    { from: /gap:4rem;/g, to: 'gap:2.5rem;' },
    { from: /gap: 3rem;/g, to: 'gap: 1.5rem;' },
    { from: /gap:3rem;/g, to: 'gap:1.5rem;' },
    { from: /padding:3rem;/g, to: 'padding:1.5rem;' },
    { from: /padding: 3rem;/g, to: 'padding: 1.5rem;' },
    { from: /padding:2.5rem;/g, to: 'padding:1.5rem;' },
    { from: /padding: 2.5rem;/g, to: 'padding: 1.5rem;' },
    { from: /padding: 10vh 0;/g, to: 'padding: 5vh 0;' },
    { from: /margin-bottom:1.5rem;/g, to: 'margin-bottom:1rem;' },
    { from: /margin-bottom: 1.5rem;/g, to: 'margin-bottom: 1rem;' },
    { from: /margin-bottom:3rem;/g, to: 'margin-bottom:1.5rem;' },
    { from: /margin-bottom: 3rem;/g, to: 'margin-bottom: 1.5rem;' },
    { from: /margin-top:4rem;/g, to: 'margin-top:2rem;' },
    { from: /margin-top: 4rem;/g, to: 'margin-top: 2rem;' },
    { from: /height:70vh;/g, to: 'height:50vh;' }
];

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    replacements.forEach(r => {
        content = content.replace(r.from, r.to);
    });
    
    fs.writeFileSync(filePath, content);
});

console.log("Spacing updated successfully.");
