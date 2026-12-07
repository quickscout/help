import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { blockWrites, drawAnnotations, embed } from './lib.mjs';

test('a capture replaces all references without claiming a longer shot name', () => {
    const root = mkdtempSync(join(tmpdir(), 'qs-help-embed-'));
    try {
        mkdirSync(join(root, 'maps'));
        writeFileSync(join(root, 'maps', 'a.mdx'), '  {/* screenshot: well — one */}\n\n{/* screenshot: well — two */}\n\n{/* screenshot: well-log — leave this */}');
        writeFileSync(join(root, 'b.mdx'), '<img src="/images/well.webp" width="430" alt="old" />\n{/* screenshot: well — shared */}');
        embed({ name: 'well', alt: 'Oil & gas: "the well"' }, root);
        const a = readFileSync(join(root, 'maps', 'a.mdx'), 'utf8');
        const b = readFileSync(join(root, 'b.mdx'), 'utf8');
        assert.equal((a.match(/src="\/images\/well.webp"/g) ?? []).length, 2);
        assert.equal((b.match(/Oil &amp; gas: &quot;the well&quot;/g) ?? []).length, 2);
        assert.ok(a.startsWith('  <Frame>\n    <img'));
        assert.ok(a.includes('screenshot: well-log'));
        assert.equal(embed({ name: 'well', alt: 'Oil & gas: "the well"' }, root), null);
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});

test('capture requests block account changes but allow read requests', async () => {
    let handler;
    await blockWrites({ route: async (_, fn) => { handler = fn; } }, new Set(), null, true);
    for (const [method, path, expected] of [
        ['POST', '/api/v1/ask/chat', 'blocked'],
        ['DELETE', '/api/v1/map/chats/demo', 'blocked'],
        ['POST', '/api/v1/account/delete', 'blocked'],
        ['POST', '/api/v1/stripe/team/checkout', 'blocked'],
        ['PATCH', '/api/v1/alerts/demo', 'blocked'],
        ['GET', '/api/v1/alerts', 'read'],
        ['GET', '/api/v1/wellbores/path/45131083', 'read'],
        ['POST', '/api/v1/wellbores', 'blocked'],
        ['PATCH', '/api/v1/wellbores/example', 'blocked'],
        ['POST', '/api/v1/tops/section', 'read'],
        ['POST', '/api/v1/tops', 'blocked'],
        ['POST', '/api/v1/snapshots/search/public', 'read'],
        ['POST', '/api/v1/snapshots/query', 'read'],
        ['POST', '/api/v1/snapshots/bits', 'read'],
        ['POST', '/api/v1/an-unrecognized-write', 'blocked'],
        ['DELETE', '/api/v1/snapshots/query', 'blocked'],
    ]) {
        let result;
        await handler({ request: () => ({ method: () => method, url: () => `https://quickscout.io${path}` }), abort: () => { result = 'blocked'; }, fallback: () => { result = 'read'; } });
        assert.equal(result, expected, `${method} ${path}`);
    }
});

test('an annotation cannot point outside the captured crop', async () => {
    const page = {
        viewportSize: () => ({ width: 1440, height: 900 }),
        locator: () => ({ first: () => ({ boundingBox: async () => ({ x: 10, y: 10, width: 40, height: 30 }) }) }),
        evaluate: async () => assert.fail('an invalid annotation must fail before drawing'),
    };
    await assert.rejects(drawAnnotations(page, [{ at: '#control', n: 1 }], { x: 100, y: 0, width: 400, height: 900 }), /outside the capture/);
});
