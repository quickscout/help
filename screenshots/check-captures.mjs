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
for (const group of navigation.groups.filter((g) => !g.hidden)) {
    for (const page of group.pages) {
        const guide = readFileSync(join(ROOT, `${page}.mdx`), 'utf8');
        if (page === 'maps/enterprise-layers') {
            assert.doesNotMatch(guide, /<img\b|!\[|screenshot:|<video\b|<iframe\b/i, 'Keep the public Enterprise walkthrough text-only');
        }
        assert.doesNotMatch(guide, /\/images\/(?:enterprise-[\w-]+|live-oklahoma-pooling)\.webp/, `${page}: retired Enterprise screenshot`);
        const names = [...guide.matchAll(/screenshot: ([\w-]+)/g)].map((m) => m[1]);
        if (names.length) pending.push({ page, names });
    }
}
console.log(`${manifest.images.length} reviewed production captures match their hashes; every linked image exists.`);
const count = pending.reduce((sum, p) => sum + p.names.length, 0);
console.log(`${count} screenshot placements remain pending on ${pending.length} public pages. See AUDIT.md.`);
if (process.argv.includes('--complete') && count) {
    for (const p of pending) console.error(`${p.page}: ${p.names.join(', ')}`);
    process.exitCode = 1;
}
