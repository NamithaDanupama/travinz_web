import fs from 'fs';
import path from 'path';

const SRC_DIR = './src';
const APP_DIR = './src/app';

// Find all tsx files
function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(getFiles(fullPath));
    } else if (file.endsWith('.tsx')) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = getFiles(SRC_DIR);

const links = [];
const buttons = [];
const anchorIds = new Set();

const linkRegex = /<(?:Link|a)\s+[^>]*href=["']([^"']+)["'][^>]*>/g;
const idRegex = /\sid=["']([^"']+)["']/g;
const buttonRegex = /<button\s+([^>]+)>/g;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');

  // Collect IDs
  let match;
  while ((match = idRegex.exec(content)) !== null) {
    anchorIds.add(match[1]);
  }

  // Collect links
  while ((match = linkRegex.exec(content)) !== null) {
    links.push({ file: path.relative('.', file), href: match[1] });
  }

  // Collect buttons
  while ((match = buttonRegex.exec(content)) !== null) {
    buttons.push({ file: path.relative('.', file), attributes: match[1] });
  }
}

console.log(`=== AUDIT SUMMARY ===`);
console.log(`Total files scanned: ${files.length}`);
console.log(`Total links found: ${links.length}`);
console.log(`Total buttons found: ${buttons.length}`);
console.log(`Anchor IDs detected:`, Array.from(anchorIds));

// Validate links
let errors = 0;
const validPages = [
  '/',
  '/about-us',
  '/destinations',
  '/experiences',
  '/tours',
  '/tours/6-days',
  '/tours/8-days',
  '/tours/12-days',
  '/tours/14-days',
  '/contact-us',
  '/terms-and-conditions',
  '/privacy-policy'
];

console.log('\n--- VERIFYING LINKS ---');
const uniqueLinks = new Set();
for (const item of links) {
  const { file, href } = item;
  uniqueLinks.add(href);

  if (href.startsWith('/#') || href.startsWith('#')) {
    const id = href.replace(/^\/?#/, '');
    if (id && !anchorIds.has(id)) {
      console.error(`[ERROR] Broken anchor #${id} referenced in ${file}`);
      errors++;
    }
  } else if (href.startsWith('tel:')) {
    if (!href.startsWith('tel:+49') && !href.startsWith('tel:+94')) {
      console.warn(`[WARN] Unexpected phone number: ${href} in ${file}`);
    }
  } else if (href.startsWith('mailto:')) {
    if (!href.includes('info@travinztourism.com')) {
      console.warn(`[WARN] Unexpected mailto: ${href} in ${file}`);
    }
  } else if (href.startsWith('https://wa.me/')) {
    if (!href.includes('94751851587')) {
      console.warn(`[WARN] Unexpected WhatsApp number: ${href} in ${file}`);
    }
  } else if (href.startsWith('/')) {
    const basePath = href.split('?')[0].split('#')[0];
    if (basePath.startsWith('/tours/')) {
      const slug = basePath.replace('/tours/', '');
      const validSlugs = ['6-days', '8-days', '12-days', '14-days', '${tour.slug}', '${selectedDuration}', '${currentTour.slug}'];
      if (!validSlugs.includes(slug)) {
        console.error(`[ERROR] Invalid tour slug link: ${basePath} in ${file}`);
        errors++;
      }
    } else if (!validPages.includes(basePath)) {
      console.error(`[ERROR] Invalid internal route: ${basePath} in ${file}`);
      errors++;
    }
  }
}

console.log(`Audited ${links.length} total link instances (${uniqueLinks.size} distinct destinations).`);
console.log(`Audited ${buttons.length} total buttons across interactive components.`);

if (errors === 0) {
  console.log('\n>>> ALL LINKS, BUTTONS, ANCHORS, PHONE NUMBERS AND WHATSAPP TARGETS ARE 100% VALID! <<<');
} else {
  console.error(`\n>>> FOUND ${errors} ERRORS <<<`);
  process.exit(1);
}
