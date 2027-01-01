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


test('Get Started opens registration and refreshed lesson labels stay in sync', () => {
  const app = fs.readFileSync(path.join(root, 'public/app.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');
  assert.match(app, /else state\.user \? setView\('dashboard'\) : openAuth\('register'\);/);
  for (const title of ['Your first program', 'Give instructions in order', 'Store your game data', 'Make choices', 'Repeat tasks']) {
    assert.ok(html.includes(title), `Missing lesson navigation title: ${title}`);
    assert.ok(app.includes(title), `Missing lesson content title: ${title}`);
  }
});

test('mobile layout includes keyboard focus and reduced-motion support', () => {
  const css = fs.readFileSync(path.join(root, 'public/styles.css'), 'utf8');
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /overflow-y:auto;-webkit-overflow-scrolling:touch/);
});
