const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const replacements = [
    { from: /font-size:\s*5rem/g, to: 'font-size: clamp(2.5rem, 8vw, 5rem)' },
    { from: /font-size:\s*4rem/g, to: 'font-size: clamp(2.2rem, 7vw, 4rem)' },
    { from: /font-size:\s*3rem/g, to: 'font-size: clamp(2rem, 6vw, 3rem)' },
    { from: /font-size:\s*2\.5rem/g, to: 'font-size: clamp(1.75rem, 5vw, 2.5rem)' },
    { from: /font-size:\s*2rem/g, to: 'font-size: clamp(1.5rem, 4vw, 2rem)' },
    
    // Convert paddings to clamp for responsive gaps
    { from: /padding:\s*4rem 0;/g, to: 'padding: clamp(2.5rem, 8vw, 4rem) 0;' },
    { from: /padding:\s*5rem 0;/g, to: 'padding: clamp(3rem, 10vw, 5rem) 0;' },
    { from: /padding:\s*4rem 0 5rem;/g, to: 'padding: clamp(2.5rem, 8vw, 4rem) 0 clamp(3rem, 10vw, 5rem);' },
    { from: /padding:\s*8rem 0 3rem;/g, to: 'padding: clamp(4rem, 12vw, 8rem) 0 clamp(2rem, 5vw, 3rem);' },
    { from: /padding:\s*3rem 0 4rem;/g, to: 'padding: clamp(2rem, 5vw, 3rem) 0 clamp(2.5rem, 8vw, 4rem);' },
    
    // Gaps and margins
    { from: /gap:\s*2\.5rem;/g, to: 'gap: clamp(1rem, 4vw, 2.5rem);' },
    { from: /gap:\s*2rem;/g, to: 'gap: clamp(1rem, 3vw, 2rem);' },
    { from: /margin-bottom:\s*2\.5rem;/g, to: 'margin-bottom: clamp(1.5rem, 4vw, 2.5rem);' },
    { from: /margin-bottom:\s*1\.5rem;/g, to: 'margin-bottom: clamp(1rem, 3vw, 1.5rem);' },
    { from: /padding:\s*1\.5rem;/g, to: 'padding: clamp(1rem, 3vw, 1.5rem);' },
    { from: /padding:\s*2rem;/g, to: 'padding: clamp(1rem, 4vw, 2rem);' }
];

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    replacements.forEach(r => {
        content = content.replace(r.from, r.to);
    });
    
    fs.writeFileSync(filePath, content);
});

console.log("Responsive clamps applied successfully.");
