const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.html')) results.push(file);
        }
    });
    return results;
}

const files = walk('c:/Users/rahim/Desktop/oneclickSmart/frontend/src/app');
let count = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    content = content.replace(/<i class="bi bi-arrow-left"><\/i>/g, '<i class="bi bi-house-door"></i>');

    if (file.endsWith('onboarding.component.html') || file.endsWith('onboarding.component.html')) {
        // Only replace the "Retour" one, not "Précédent"
        content = content.replace('<i class="bi bi-arrow-left me-2"></i>\n            Retour', '<i class="bi bi-house-door me-2"></i>\n            Retour');
    } else {
        content = content.replace(/<i class="bi bi-arrow-left me-2"><\/i>/g, '<i class="bi bi-house-door me-2"></i>');
    }

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated', file);
        count++;
    }
});

console.log(`Replaced in ${count} files.`);
