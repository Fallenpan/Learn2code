'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('browser bundle does not contain a Supabase service-role or secret key', () => {
  const browserFiles = ['public/index.html', 'public/app.js', 'public/styles.css'];
  for (const file of browserFiles) {
    const content = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(content, /SUPABASE_SERVICE_ROLE_KEY|sb_secret_[A-Za-z0-9_-]+/i, file);
  }
});

test('server enforces API and Socket.IO payload limits and checks submitted source', () => {
  const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  assert.match(server, /app\.use\('\/api',\s*rateLimit\(/);
  assert.match(server, /maxHttpBufferSize:\s*16\s*\*\s*1024/);
  assert.match(server, /verifySourceSolution\(lang,\s*puzzle\.id,\s*sourceCode\)/);
  assert.match(server, /x-codecraft-internal-key/);
});
