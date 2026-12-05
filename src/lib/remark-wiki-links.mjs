import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve from this module rather than process.cwd(): `astro check` can bundle the
// plugin into a temporary module, so fall back to the project root when the
// module-relative directory holds no Markdown.
const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
const CANDIDATES = [
  path.resolve(MODULE_DIR, '../content/wiki'),
  path.resolve(process.cwd(), 'src/content/wiki'),
];

function hasMarkdown(directory) {
  if (!fs.existsSync(directory)) return false;
  return fs.readdirSync(directory, { withFileTypes: true }).some((entry) =>
    entry.isDirectory()
      ? hasMarkdown(path.join(directory, entry.name))
      : entry.name.endsWith('.md')
  );
}

const WIKI_DIR = CANDIDATES.find(hasMarkdown) ?? CANDIDATES[0];

const HUB_LINKS = {
  covenants: '/category/covenants/',
  'universe & cosmology': '/category/universe/',
  'classes & mechanics': '/category/classes/',
  'world atlas': '/category/world/',
  games: '/category/games/',
  manga: '/category/manga/',
  'master realm ost': '/ost/',
  '322-card oracle': '/cards/',
  'oracle database': '/cards/',
  'glimmerfall manga': '/manga/',
  'chapter index': '/manga/',
};

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/\s+/g, ' ')
    .replace(/[.,;:]+$/g, '')
    .trim();
}

function variants(title) {
  const results = new Set();
  const add = (value) => {
    if (!value) return;
    results.add(value);
    results.add(value.replace(/^the\s+/, ''));
  };

  add(title);
  add(title.replace(/\s*\([^)]*\)/g, ''));
  if (title.includes(' - ')) {
    add(title.split(' - ')[0]);
  }
  if (title.includes(':')) {
    add(title.split(':')[0]);
  }
  return [...results];
}

function walk(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...walk(full));
    else if (entry.name.endsWith('.md')) found.push(full);
  }
  return found;
}

function buildLinkMap() {
  const map = new Map();
  for (const [label, href] of Object.entries(HUB_LINKS)) {
    map.set(normalize(label), href);
  }

  for (const file of walk(WIKI_DIR)) {
    const source = fs.readFileSync(file, 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const titleMatch = frontmatter[1].match(/^title:\s*(.+)$/m);
    if (!titleMatch) continue;

    const title = titleMatch[1].trim().replace(/^["']|["']$/g, '');
    const relative = path.relative(WIKI_DIR, file);
    const category = relative.split(path.sep)[0];
    const slug = path.basename(file, '.md');
    const href = `/wiki/${category}/${slug}/`;

    for (const variant of variants(title)) {
      map.set(normalize(variant), href);
    }
  }
  return map;
}

let linkMap;

function textNode(value) {
  return { type: 'text', value };
}

function linkNode(href, label) {
  return {
    type: 'link',
    url: href,
    children: [textNode(label)],
    data: { hProperties: { className: ['wiki-link'] } },
  };
}

function replaceText(value, fileName, warnings) {
  if (!value.includes('[[')) return [textNode(value)];

  const nodes = [];
  const pattern = /\[\[([^\]]+)\]\]/g;
  let cursor = 0;
  let match;

  while ((match = pattern.exec(value)) !== null) {
    if (match.index > cursor) nodes.push(textNode(value.slice(cursor, match.index)));

    const [rawTarget, rawLabel] = match[1].split('|').map((part) => part.trim());
    const customLabel = rawLabel && !rawLabel.startsWith('/') ? rawLabel : undefined;

    if (rawTarget.startsWith('/')) {
      nodes.push(linkNode(rawTarget, customLabel || rawLabel || rawTarget));
    } else {
      const href = linkMap.get(normalize(rawTarget));
      if (href) {
        nodes.push(linkNode(href, customLabel || rawTarget));
      } else {
        warnings.add(`${path.relative(process.cwd(), fileName)}: unresolved link [[${rawTarget}]]`);
        nodes.push(textNode(customLabel || rawTarget));
      }
    }
    cursor = match.index + match[0].length;
  }

  if (cursor < value.length) nodes.push(textNode(value.slice(cursor)));
  return nodes;
}

function visit(node, fileName, warnings) {
  if (!Array.isArray(node.children)) return;
  if (node.type === 'code' || node.type === 'inlineCode' || node.type === 'html') return;

  const next = [];
  for (const child of node.children) {
    if (child.type === 'text') {
      next.push(...replaceText(child.value, fileName, warnings));
    } else {
      visit(child, fileName, warnings);
      next.push(child);
    }
  }
  node.children = next;
}

export default function remarkWikiLinks() {
  linkMap = buildLinkMap();
  const warnings = new Set();

  return (tree, file) => {
    visit(tree, file.path || 'unknown.md', warnings);
    for (const warning of warnings) {
      console.warn(`[wiki-links] ${warning}`);
    }
  };
}
