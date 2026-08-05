const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\D-ROCK\\Desktop\\usedcar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

// Old footer fragments
const oldEmailLi = '<li style="display:flex; gap:0.5rem; margin-top:0.5rem;"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> contact@premiumusedcars.com</li>';
const oldPhoneLi = '<li style="display:flex; gap:0.5rem; margin-top:0.5rem;"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> +1 (555) 123-4567</li>';
const oldAddressLi = '<li style="display:flex; gap:0.5rem;"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> MMR Complex, Chinna Thirupathi, Salem, TN 636008, India</li>';
const oldAddressLi2 = '<li style="display:flex; gap:0.5rem;"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> MMR Complex, Chinna Thirupathi, <br>Salem, TN 636008, India</li>';

// New interactive footer fragments
// In CSS, .footer-col ul li a already has some basic styling. I will add an inline transition and hover logic or just rely on global a.
const newAddressLi = '<li style="display:flex; gap:0.75rem;"><svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="2" viewBox="0 0 24 24" style="margin-top:4px;"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> <a href="https://maps.google.com/?q=MMR+Complex,+Chinna+Thirupathi,+Salem,+TN+636008" target="_blank" style="color:var(--text-secondary); text-decoration:none; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--text-secondary)\'">MMR Complex, Chinna Thirupathi,<br>Salem, TN 636008, India</a></li>';
const newEmailLi = '<li style="display:flex; gap:0.75rem; margin-top:0.75rem;"><svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="2" viewBox="0 0 24 24" style="margin-top:2px;"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> <a href="mailto:info@thestackly.com" style="color:var(--text-secondary); text-decoration:none; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--text-secondary)\'">info@thestackly.com</a></li>';
const newPhoneLi = '<li style="display:flex; gap:0.75rem; margin-top:0.75rem;"><svg width="18" height="18" fill="none" stroke="var(--accent)" stroke-width="2" viewBox="0 0 24 24" style="margin-top:2px;"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> <a href="tel:6758585497" style="color:var(--text-secondary); text-decoration:none; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--text-secondary)\'">+91 67585 85497</a></li>';

// Update contact.html specific blocks (the large ones)
const oldContactEmailStr = '<a href="mailto:contact@premiumusedcars.com" style="color:var(--text-secondary); font-size:1rem;">contact@premiumusedcars.com</a>';
const newContactEmailStr = '<a href="mailto:info@thestackly.com" style="color:var(--text-secondary); font-size:1rem; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--text-secondary)\'">info@thestackly.com</a>';

const oldContactPhoneStr = '<a href="tel:5551234567" style="color:var(--text-secondary); font-size:1rem;">+1 (555) 123-4567</a>';
const newContactPhoneStr = '<a href="tel:6758585497" style="color:var(--text-secondary); font-size:1rem; transition:color 0.2s;" onmouseover="this.style.color=\'var(--accent)\'" onmouseout="this.style.color=\'var(--text-secondary)\'">+91 67585 85497</a>';

let updatedCount = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Replace footer items
    if (content.includes(oldAddressLi)) {
        content = content.replace(oldAddressLi, newAddressLi);
        changed = true;
    }
    if (content.includes(oldAddressLi2)) {
        content = content.replace(oldAddressLi2, newAddressLi);
        changed = true;
    }
    if (content.includes(oldEmailLi)) {
        content = content.replace(oldEmailLi, newEmailLi);
        changed = true;
    }
    if (content.includes(oldPhoneLi)) {
        content = content.replace(oldPhoneLi, newPhoneLi);
        changed = true;
    }

    // Replace contact page main blocks
    if (file === 'contact.html') {
        if (content.includes(oldContactEmailStr)) {
            content = content.replace(oldContactEmailStr, newContactEmailStr);
            changed = true;
        }
        if (content.includes(oldContactPhoneStr)) {
            content = content.replace(oldContactPhoneStr, newContactPhoneStr);
            changed = true;
        }
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        console.log(`Updated contact details in ${file}`);
        updatedCount++;
    }
});

console.log(`Done. Updated ${updatedCount} files.`);
