import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const REQUIRED_FILES = [
    'index.html',
    'styles.css',
    'app.js',
    'assets/favicon.svg',
    'assets/apple-touch-icon.png',
    'assets/linkedin-qr.svg',
    'assets/og-thumbnail.png',
];

const RUNTIME_KEYS = new Set([
    'pageTitle',
    'themeToDark',
    'themeToLight',
    'emailCopied',
]);

const FORBIDDEN_PATTERNS = [
    { name: 'tel: link', regex: /\btel:/i },
    { name: 'Brazilian phone country code (+55)', regex: /\+55\b/ },
    { name: 'mobile phone number pattern', regex: /\b9-?\d{4}-?\d{4}\b/ },
    { name: 'external qrserver dependency', regex: /qrserver/i },
    { name: 'legacy purple/pink hex (#8b5cf6)', regex: /#8b5cf6/i },
    { name: 'legacy purple/pink hex (#ec4899)', regex: /#ec4899/i },
    { name: 'legacy purple/pink hex (#a78bfa)', regex: /#a78bfa/i },
    { name: 'street address', regex: /\bRua\s+[A-ZÀ-ÿ][^<\n]{2,},\s*\d{2,5}\b/ },
    { name: 'deprecated notebooks.azure.com link', regex: /notebooks\.azure\.com/i },
    { name: 'unfilled template placeholder', regex: /espaço para quantificar|\[X%\]|R\$ \[Y\]/i },
    { name: 'personal gmail address', regex: /@gmail\.com/i },
    { name: 'unpassed exam retake note', regex: /Retake Nov 2027/i },
    { name: 'unfinished degree badge', regex: /Coursework · Unfinished|Cursado · Incompleto/i },
    { name: 'exact internal cloud spend', regex: /500k\/m[oê]/i },
];

const errors = [];

function check(label, fn) {
    try {
        const detail = fn();
        console.log(`PASS  ${label}${detail ? ` (${detail})` : ''}`);
    } catch (err) {
        console.error(`FAIL  ${label}: ${err.message}`);
        errors.push(`${label}: ${err.message}`);
    }
}

function normalizeWs(str) {
    return str.replace(/\s+/g, ' ').trim();
}

function decodeHtmlEntities(str) {
    return str
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
}

function extractMatchingInner(source, openEndIdx, tagName) {
    const tokenRe = new RegExp(`<(\\/?)${tagName}\\b[^>]*>`, 'gi');
    tokenRe.lastIndex = openEndIdx;
    let depth = 1;
    let m;
    while ((m = tokenRe.exec(source)) !== null) {
        if (m[1] === '/') {
            depth -= 1;
            if (depth === 0) {
                return source.slice(openEndIdx, m.index);
            }
        } else if (!m[0].endsWith('/>')) {
            depth += 1;
        }
    }
    return null;
}

// 1. Required files and HTML envelope
check('Required files & HTML structure', () => {
    for (const file of REQUIRED_FILES) {
        if (!existsSync(file)) {
            throw new Error(`Missing required file: ${file}`);
        }
    }
    const html = readFileSync('index.html', 'utf8');
    if (!html.includes('<!DOCTYPE html>')) {
        throw new Error('index.html is missing <!DOCTYPE html>');
    }
    if (!html.includes('</html>')) {
        throw new Error('index.html is missing closing </html>');
    }
    return `${REQUIRED_FILES.length} files present`;
});

const html = existsSync('index.html') ? readFileSync('index.html', 'utf8') : '';
const css = existsSync('styles.css') ? readFileSync('styles.css', 'utf8') : '';
const js = existsSync('app.js') ? readFileSync('app.js', 'utf8') : '';

// 2. JavaScript syntax
check('JavaScript syntax (app.js)', () => {
    execFileSync(process.execPath, ['--check', 'app.js'], { stdio: 'pipe' });
    return `node ${process.version}`;
});

// Load TRANSLATIONS once for checks 3 & 7
let translations = null;
function loadTranslations() {
    if (translations) return translations;
    const startMarker = 'var TRANSLATIONS = ';
    const endMarker = '    var currentLang = ';
    const startIdx = js.indexOf(startMarker);
    const endIdx = js.indexOf(endMarker);
    if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
        throw new Error('Could not locate TRANSLATIONS object in app.js');
    }
    translations = new Function(`${js.slice(startIdx, endIdx)}return TRANSLATIONS;`)();
    if (!translations?.en || !translations?.pt) {
        throw new Error('TRANSLATIONS must define both "en" and "pt" dictionaries');
    }
    return translations;
}

// 3. EN / PT translation parity & orphan keys
check('Translation parity & orphan keys (EN / PT)', () => {
    const attrRe = /data-i18n(?:-html|-aria-label)?="([^"]+)"/g;
    const keys = new Set();
    let match;
    while ((match = attrRe.exec(html)) !== null) {
        keys.add(match[1]);
    }
    if (keys.size === 0) {
        throw new Error('No data-i18n keys found in index.html');
    }

    const dict = loadTranslations();
    const problems = [];
    for (const key of keys) {
        for (const lang of ['en', 'pt']) {
            if (!Object.prototype.hasOwnProperty.call(dict[lang], key)) {
                problems.push(`${lang}.${key} (missing)`);
            } else if (!String(dict[lang][key]).trim()) {
                problems.push(`${lang}.${key} (empty)`);
            }
        }
    }

    for (const lang of ['en', 'pt']) {
        for (const key of Object.keys(dict[lang])) {
            if (!keys.has(key) && !RUNTIME_KEYS.has(key)) {
                problems.push(`${lang}.${key} (orphan)`);
            }
        }
    }

    if (problems.length > 0) {
        throw new Error(`Invalid translation entries: ${problems.join(', ')}`);
    }

    return `${keys.size} HTML keys + ${RUNTIME_KEYS.size} runtime keys verified in en & pt`;
});

// 4. Privacy & legacy guardrails
check('Privacy & legacy guardrails', () => {
    const files = [
        ['index.html', html],
        ['styles.css', css],
        ['app.js', js],
    ];
    const hits = [];
    for (const [filename, content] of files) {
        for (const { name, regex } of FORBIDDEN_PATTERNS) {
            if (regex.test(content)) {
                hits.push(`${filename} matched ${name}`);
            }
        }
    }
    if (hits.length > 0) {
        throw new Error(hits.join('; '));
    }
    return `${FORBIDDEN_PATTERNS.length} patterns clean across 3 files`;
});

// 5. External link security
check('External link rel="noopener noreferrer"', () => {
    let total = 0;
    const bad = [];
    for (const [filename, content] of [['index.html', html], ['app.js', js]]) {
        const anchors = content.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
        total += anchors.length;
        for (const tag of anchors) {
            if (!/\brel="[^"]*\bnoopener\b[^"]*\bnoreferrer\b[^"]*"/.test(tag) &&
                !/\brel="[^"]*\bnoreferrer\b[^"]*\bnoopener\b[^"]*"/.test(tag)) {
                bad.push(`${filename}: ${tag}`);
            }
        }
    }
    if (bad.length > 0) {
        throw new Error(`Missing rel="noopener noreferrer" on: ${bad.join(' | ')}`);
    }
    return `${total} external links checked`;
});

// 6. Local asset references & SVG check
check('Local asset references & SVG integrity', () => {
    const refRe = /\b(?:href|src)="([^"]+)"/g;
    const checked = new Set();
    const missing = [];
    let match;
    while ((match = refRe.exec(html)) !== null) {
        const raw = match[1].trim();
        if (
            !raw ||
            raw.startsWith('#') ||
            raw.startsWith('http://') ||
            raw.startsWith('https://') ||
            raw.startsWith('mailto:') ||
            raw.startsWith('data:')
        ) {
            continue;
        }
        const cleanPath = raw.split(/[?#]/)[0];
        if (!cleanPath || checked.has(cleanPath)) continue;
        checked.add(cleanPath);
        if (!existsSync(resolve(cleanPath))) {
            missing.push(cleanPath);
        }
    }

    if (missing.length > 0) {
        throw new Error(`Missing referenced assets: ${missing.join(', ')}`);
    }

    for (const svgPath of ['assets/favicon.svg', 'assets/linkedin-qr.svg']) {
        const svg = readFileSync(svgPath, 'utf8');
        if (!svg.includes('<svg') || !svg.includes('</svg>')) {
            throw new Error(`${svgPath} is not a valid SVG document`);
        }
    }

    return `${checked.size} local refs + 2 SVGs valid`;
});

// 7. EN HTML default content ↔ TRANSLATIONS.en drift check
check('EN HTML ↔ TRANSLATIONS.en drift check', () => {
    const dict = loadTranslations().en;
    const tagRe = /<([a-zA-Z0-9]+)\b[^>]*\b(data-i18n(?:-html)?)="([^"]+)"[^>]*>/g;
    const drifts = [];
    let checked = 0;
    let m;
    while ((m = tagRe.exec(html)) !== null) {
        const tagName = m[1];
        const attr = m[2];
        const key = m[3];
        const openEnd = m.index + m[0].length;
        const inner = extractMatchingInner(html, openEnd, tagName);
        if (inner === null) {
            drifts.push(`${key}: could not find closing </${tagName}>`);
            continue;
        }
        const htmlVal = attr === 'data-i18n-html'
            ? normalizeWs(inner)
            : normalizeWs(decodeHtmlEntities(inner));
        const jsVal = normalizeWs(String(dict[key] ?? ''));
        checked += 1;
        if (htmlVal !== jsVal) {
            drifts.push(`${key}\n    HTML: ${htmlVal}\n    JS:   ${jsVal}`);
        }
    }
    if (drifts.length > 0) {
        throw new Error(`Drift detected:\n  ${drifts.join('\n  ')}`);
    }
    return `${checked} EN elements match TRANSLATIONS.en`;
});

// 8. JSON-LD structured data validity
check('JSON-LD structured data validity', () => {
    const m = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    if (!m) {
        throw new Error('Missing <script type="application/ld+json"> block in index.html');
    }
    const parsed = JSON.parse(m[1]);
    if (parsed['@type'] !== 'Person') {
        throw new Error(`Expected @type "Person", got "${parsed['@type']}"`);
    }
    if (!parsed.name || !parsed.url) {
        throw new Error('JSON-LD Person must include name and url');
    }
    return `@type=${parsed['@type']}, name=${parsed.name}`;
});

if (errors.length > 0) {
    console.error(`\nValidation failed with ${errors.length} error(s).`);
    process.exit(1);
}

console.log('\nAll validation checks passed.');
