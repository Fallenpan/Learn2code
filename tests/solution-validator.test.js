'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { verifySourceSolution, stripComments } = require('../solution-validator');

const valid = [
  ['python', 'py-01', 'print("Hello, world!")'],
  ['python', 'py-02', 'print("สวัสดี Python")'],
  ['python', 'py-03', 'print(2 + 3)'],
  ['python', 'py-04', 'print(4 * 3)'],
  ['python', 'py-05', 'word = "code"\nprint(len(word))'],
  ['python', 'py-06', 'for number in range(1, 4):\n    print(number)'],
  ['python', 'py-07', 'numbers = [2, 4, 6]\nprint(sum(numbers))'],
  ['python', 'py-08', 'score = 75\nif score >= 50:\n    print("Pass")'],
  ['python', 'py-09', 'word = "arena"\nprint(word.upper())'],
  ['python', 'py-10', 'def add(a, b):\n    return a + b\n\nprint(add(7, 5))'],
  ['lua', 'lua-01', 'print("Hello, Lua!")'],
  ['lua', 'lua-02', 'print("สวัสดี Lua")'],
  ['lua', 'lua-03', 'print(6 + 4)'],
  ['lua', 'lua-04', 'print(4 * 3)'],
  ['lua', 'lua-05', 'local word = "code"\nprint(#word)'],
  ['lua', 'lua-06', 'for number = 1, 3 do\n    print(number)\nend'],
  ['lua', 'lua-07', 'local values = {2, 4, 6}\nlocal total = 0\nfor _, value in ipairs(values) do\n    total = total + value\nend\nprint(total)'],
  ['lua', 'lua-08', 'local score = 75\nif score >= 50 then\n    print("Pass")\nend'],
  ['lua', 'lua-09', 'local word = "arena"\nprint(string.upper(word))'],
  ['lua', 'lua-10', 'local function add(a, b)\n    return a + b\nend\nprint(add(7, 5))']
];

test('all 20 curated Python and Lua solutions are accepted', () => {
  for (const [lang, id, source] of valid) assert.equal(verifySourceSolution(lang, id, source), true, `${lang}/${id}`);
});

test('client-forged output cannot pass with unrelated source', () => {
  for (const [lang, id] of valid) assert.equal(verifySourceSolution(lang, id, 'print("not the solution")'), false, `${lang}/${id}`);
});

test('starter comments are ignored but comments cannot carry the answer', () => {
  assert.equal(verifySourceSolution('python', 'py-01', '# solve it\nprint("Hello, world!") # done'), true);
  assert.equal(verifySourceSolution('python', 'py-01', '# print("Hello, world!")'), false);
  assert.equal(verifySourceSolution('lua', 'lua-01', '-- solve it\nprint("Hello, Lua!")'), true);
});

test('unsupported languages, unknown puzzles, and oversized code are rejected', () => {
  assert.equal(verifySourceSolution('block', 'bl-01', 'anything'), false);
  assert.equal(verifySourceSolution('python', 'py-99', 'print(1)'), false);
  assert.equal(verifySourceSolution('python', 'py-01', 'x'.repeat(4001)), false);
});

test('comment stripping preserves hash and dash sequences inside quoted strings', () => {
  assert.equal(stripComments('print("a#b") # trailing', 'python'), 'print("a#b")');
  assert.equal(stripComments('print("a--b") -- trailing', 'lua'), 'print("a--b")');
});
