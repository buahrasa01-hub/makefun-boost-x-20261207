// Boost X entry: hand in the four quote-post addresses from POSTS.json.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const parsed = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
if (!Array.isArray(parsed.posts) || parsed.posts.length !== 4) {
  console.error('POSTS.json must list exactly four posts');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`handed in ${parsed.posts.length} posts`);
