const fs = require('fs');
const path = require('path');

const fixes = [
  { file: 'src/app/admin/admin.component.ts', remove: 'TranslatePipe' },
  { file: 'src/app/blog/blog.component.ts', remove: 'RouterLink' },
  { file: 'src/app/contact/contact.component.ts', remove: 'RouterLink' },
  { file: 'src/app/documentation/documentation.component.ts', remove: 'RouterLink' },
  { file: 'src/app/faq/faq.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/analytics-detailles.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/collaboration-equipe.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/creation-visuelle.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/engagement-automatise.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/generation-contenu-ia.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/gestion-multi-comptes.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/gestion-multi-plateformes.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/planification-intelligente.component.ts', remove: 'RouterLink' },
  { file: 'src/app/fonctionnalites/rapports-personnalises.component.ts', remove: 'RouterLink' },
  { file: 'src/app/paiement/paiement.component.ts', remove: 'RouterLink' }
];

fixes.forEach(fix => {
  const filePath = path.join(__dirname, fix.file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Pattern to remove the import from the imports array
    // E.g. [CommonModule, RouterLink, NgxParticlesModule] -> [CommonModule, NgxParticlesModule]
    
    const regex = new RegExp(`,\\s*${fix.remove}\\s*|\\s*${fix.remove}\\s*,?`, 'g');
    
    // Also remove from the top-level imports: "import { RouterLink } from '@angular/router';"
    const importRegex = new RegExp(`import\\s+{[^}]*?\\b${fix.remove}\\b[^}]*?}\\s+from\\s+['"][^'"]+['"];?\\n?`, 'g');
    
    // For imports array:
    content = content.replace(regex, (match, offset, str) => {
      // Don't replace if it's part of top-level import statement, handled by another step, 
      // but the regex above `,\s*RouterLink\s*|\s*RouterLink\s*,?` might match inside `import { RouterLink }`.
      return '';
    });
    
    // Wait, let's be more precise.
    let lines = content.split('\\n');
    lines = lines.map(line => {
      if (line.includes('imports: [')) {
        return line.replace(new RegExp(`,\\s*${fix.remove}\\s*`, 'g'), '')
                   .replace(new RegExp(`\\s*${fix.remove}\\s*,`, 'g'), '')
                   .replace(new RegExp(`\\s*${fix.remove}\\s*`, 'g'), '');
      }
      if (line.startsWith('import ') && line.includes(fix.remove)) {
        let newLine = line.replace(new RegExp(`,\\s*${fix.remove}\\s*`, 'g'), '')
                          .replace(new RegExp(`\\s*${fix.remove}\\s*,`, 'g'), '')
                          .replace(new RegExp(`{\\s*${fix.remove}\\s*}`, 'g'), '{}')
                          .replace(new RegExp(`\\s*${fix.remove}\\s*`, 'g'), '');
        if (newLine.includes('{}')) {
          return '';
        }
        return newLine;
      }
      return line;
    });
    
    fs.writeFileSync(filePath, lines.join('\\n'), 'utf8');
    console.log(`Fixed ${fix.file}`);
  }
});
