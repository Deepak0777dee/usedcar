const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = ['index.html', 'benefits.html', 'sustainability.html', 'contact.html'];

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Add z-index: 1 to the header style to create a stacking context
    // This prevents the z-index:-1 background image from hiding behind the body background
    content = content.replace(
        /<header style="position:relative;/g,
        '<header style="position:relative; z-index:1;'
    );

    fs.writeFileSync(filePath, content);
    console.log(`Fixed header z-index in ${file}`);
});
console.log('Done.');
