// Picks the content-hashed copies (models/iss.<hash>.glb) the retired app uploaded to orbis-assets. Only keys whose
// plain twin (models/iss.glb) is in the bucket are deletable; hashed keys without one are reported and kept.
//   node scripts/hashed-duplicates.mjs listing.json delete.txt orphans.txt
import { readFileSync, writeFileSync } from 'node:fs';

const DIRS = /^(models|textures|data\/(airports|incidents|games|plastik|drifters|currents))\//;
const HASH = /\.[0-9a-f]{12}(?=\.[^./]+$)/;

export function pick(objects) {
  const keys = new Set(objects.map((o) => o.Key));
  const dup = [], orphans = [];
  for (const o of objects) {
    if (!DIRS.test(o.Key) || !HASH.test(o.Key)) continue;
    (keys.has(o.Key.replace(HASH, '')) ? dup : orphans).push(o);
  }
  return { dup, orphans };
}

const [listing, out, rest] = process.argv.slice(2);
if (listing) {
  const { dup, orphans } = pick(JSON.parse(readFileSync(listing, 'utf8')).Contents ?? []);
  writeFileSync(out, dup.map((o) => o.Key + '\n').join(''));
  writeFileSync(rest, orphans.map((o) => o.Key + '\n').join(''));
  const mb = (l) => (l.reduce((s, o) => s + o.Size, 0) / 1e6).toFixed(1);
  console.log(`duplicates: ${dup.length} files, ${mb(dup)} MB`);
  console.log(`hashed without plain twin (kept): ${orphans.length} files, ${mb(orphans)} MB`);
}
