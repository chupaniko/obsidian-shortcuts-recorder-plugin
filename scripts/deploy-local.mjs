import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const vault = process.env.OBSIDIAN_VAULT;
if (!vault || !existsSync(join(vault, '.obsidian'))) throw Error('Set OBSIDIAN_VAULT to your vault directory');
const { id } = JSON.parse(readFileSync('manifest.json', 'utf8'));
const dest = join(vault, '.obsidian', 'plugins', id);
mkdirSync(dest, { recursive: true });
for (const file of ['main.js', 'styles.css', 'manifest.json']) {
  if (file !== 'styles.css' || existsSync(file)) copyFileSync(join('dist', file), join(dest, file));
}
console.log(dest);
