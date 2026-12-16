// Check published images and reviewed capture hashes; --complete also requires every public marker.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { ROOT, mdxFiles } from './lib.mjs';

const manifest = JSON.parse(readFileSync(join(ROOT, 'screenshots', 'production-captures.json')));
const reviewedFiles = new Set(manifest.images.map((image) => image.file));
assert.equal(reviewedFiles.size, manifest.images.length, 'Duplicate image in the reviewed manifest');
for (const image of manifest.images) {
    const bytes = readFileSync(join(ROOT, image.file));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), image.sha256, `${image.file}: review and record the replacement capture`);
    assert.ok(image.annotated && image.commit && image.capturedAt, `${image.file}: incomplete provenance`);
}
for (const file of mdxFiles(ROOT)) {
    for (const [, path] of readFileSync(file, 'utf8').matchAll(/(?:src|href)="(\/images\/[^"#?]+)"/g)) {
        assert.ok(existsSync(join(ROOT, path)), `${file}: missing ${path}`);
        if (path.startsWith('/images/live-')) {
            assert.ok(reviewedFiles.has(path.slice(1)), `${file}: ${path} has no reviewed production capture`);
        }
    }
}

const navigation = JSON.parse(readFileSync(join(ROOT, 'docs.json'))).navigation;
const pending = [];
const publicImages = new Set();
// A historical lease export menu left a bench visible behind it. Keep the whole file private.
const restricted = /^images\/(?:enterprise-[\w-]+|live-oklahoma-pooling|lease-record-export|lease-export-wells|export-a-lease-2)\.webp$/;
for (const group of navigation.groups.filter((g) => !g.hidden)) {
    for (const page of group.pages) {
        const guide = readFileSync(join(ROOT, `${page}.mdx`), 'utf8');
        if (page === 'maps/enterprise-layers') {
            assert.doesNotMatch(guide, /<img\b|!\[|screenshot:|<video\b|<iframe\b/i, 'Keep the public Enterprise walkthrough text-only');
        }
        for (const [, image] of guide.matchAll(/\/(images\/[\w.-]+\.webp)/g)) {
            assert.doesNotMatch(image, restricted, `${page}: retired Enterprise screenshot`);
            assert.ok(existsSync(join(ROOT, image)), `${page}: missing ${image}`);
            publicImages.add(image);
        }
        const names = [...guide.matchAll(/screenshot: ([\w-]+)/g)].map((m) => m[1]);
        if (names.length) pending.push({ page, names });
    }
}
// Removing a link leaves a screenshot reachable by URL unless Mintlify also excludes it.
const rules = readFileSync(join(ROOT, '.mintignore'), 'utf8').split(/\r?\n/).map(line => line.trim());
assert.ok(rules.includes('images/*'), 'Exclude screenshots by default in .mintignore');
assert.deepEqual(
    rules.filter(line => line.startsWith('!images/')),
    [...publicImages].sort().map(file => '!' + file),
    'Keep the .mintignore exceptions in sync with the reviewed screenshots in public guides',
);
console.log(`${publicImages.size} screenshots approved for the public guides.`);
console.log(`${manifest.images.length} reviewed production captures match their hashes; every linked image exists.`);
const count = pending.reduce((sum, p) => sum + p.names.length, 0);
console.log(`${count} screenshot placements remain pending on ${pending.length} public pages. See AUDIT.md.`);
if (process.argv.includes('--complete') && count) {
    for (const p of pending) console.error(`${p.page}: ${p.names.join(', ')}`);
    process.exitCode = 1;
}
