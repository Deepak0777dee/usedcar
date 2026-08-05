const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const oldAddress1 = "123 Premium Blvd, Beverly Hills, CA 90210";
const oldAddress2 = "123 Premium Blvd, <br>Beverly Hills, CA 90210";
const newAddress1 = "86-90 Paul Street, London, EC2A 4NE, UK";
const newAddress2 = "86-90 Paul Street, <br>London, EC2A 4NE, UK";

let updatedCount = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    if (content.includes(oldAddress1)) {
        content = content.replace(new RegExp(oldAddress1, 'g'), newAddress1);
        changed = true;
    }
    
    if (content.includes(oldAddress2)) {
        content = content.replace(new RegExp(oldAddress2.replace(/<br>/g, '\\s*<br>\\s*'), 'g'), newAddress2);
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated address in ${file}`);
        updatedCount++;
    }
});

console.log(`Done. Updated ${updatedCount} files.`);
