'use strict';

// Conservative server-side validators for the 20 fixed text-code starter puzzles.
// This is deliberately NOT a general-purpose Python/Lua interpreter. It accepts a
// small set of safe, known-correct solution forms and never executes submitted code.
const PYTHON = {
  'py-01': [/^\s*print\s*\(\s*(?:"Hello, world!"|'Hello, world!')\s*\)\s*$/],
  'py-02': [/^\s*print\s*\(\s*(?:"สวัสดี Python"|'สวัสดี Python')\s*\)\s*$/],
  'py-03': [/^\s*print\s*\(\s*2\s*\+\s*3\s*\)\s*$/],
  'py-04': [/^\s*print\s*\(\s*4\s*\*\s*3\s*\)\s*$/],
  'py-05': [
    /^\s*print\s*\(\s*len\s*\(\s*(?:"code"|'code')\s*\)\s*\)\s*$/,
    /^\s*word\s*=\s*(?:"code"|'code')\s*\r?\n\s*print\s*\(\s*len\s*\(\s*word\s*\)\s*\)\s*$/
  ],
  'py-06': [/^\s*for\s+([A-Za-z_]\w*)\s+in\s+range\s*\(\s*1\s*,\s*4\s*\)\s*:\s*print\s*\(\s*\1\s*\)\s*$/],
  'py-07': [
    /^\s*print\s*\(\s*sum\s*\(\s*\[\s*2\s*,\s*4\s*,\s*6\s*\]\s*\)\s*\)\s*$/,
    /^\s*numbers\s*=\s*\[\s*2\s*,\s*4\s*,\s*6\s*\]\s*\r?\n\s*print\s*\(\s*sum\s*\(\s*numbers\s*\)\s*\)\s*$/
  ],
  'py-08': [/^\s*score\s*=\s*75\s*\r?\n\s*if\s+score\s*>=\s*50\s*:\s*print\s*\(\s*(?:"Pass"|'Pass')\s*\)\s*$/],
  'py-09': [
    /^\s*print\s*\(\s*(?:"arena"|'arena')\s*\.\s*upper\s*\(\s*\)\s*\)\s*$/,
    /^\s*word\s*=\s*(?:"arena"|'arena')\s*\r?\n\s*print\s*\(\s*word\s*\.\s*upper\s*\(\s*\)\s*\)\s*$/
  ],
  'py-10': [/^\s*def\s+add\s*\(\s*a\s*,\s*b\s*\)\s*:\s*\r?\n\s+return\s+a\s*\+\s*b\s*\r?\n\s*print\s*\(\s*add\s*\(\s*7\s*,\s*5\s*\)\s*\)\s*$/]
};

const LUA = {
  'lua-01': [/^\s*print\s*\(\s*(?:"Hello, Lua!"|'Hello, Lua!')\s*\)\s*$/],
  'lua-02': [/^\s*print\s*\(\s*(?:"สวัสดี Lua"|'สวัสดี Lua')\s*\)\s*$/],
  'lua-03': [/^\s*print\s*\(\s*6\s*\+\s*4\s*\)\s*$/],
  'lua-04': [/^\s*print\s*\(\s*4\s*\*\s*3\s*\)\s*$/],
  'lua-05': [
    /^\s*print\s*\(\s*#\s*(?:"code"|'code')\s*\)\s*$/,
    /^\s*local\s+word\s*=\s*(?:"code"|'code')\s*\r?\n\s*print\s*\(\s*#\s*word\s*\)\s*$/
  ],
  'lua-06': [/^\s*for\s+([A-Za-z_]\w*)\s*=\s*1\s*,\s*3\s*do\s*print\s*\(\s*\1\s*\)\s*end\s*$/],
  'lua-07': [/^\s*local\s+values\s*=\s*\{\s*2\s*,\s*4\s*,\s*6\s*\}\s*\r?\n\s*local\s+total\s*=\s*0\s*\r?\n\s*for\s+_,\s*value\s+in\s+ipairs\s*\(\s*values\s*\)\s*do\s*\r?\n\s*total\s*=\s*total\s*\+\s*value\s*\r?\n\s*end\s*\r?\n\s*print\s*\(\s*total\s*\)\s*$/],
  'lua-08': [/^\s*local\s+score\s*=\s*75\s*\r?\n\s*if\s+score\s*>=\s*50\s*then\s*print\s*\(\s*(?:"Pass"|'Pass')\s*\)\s*end\s*$/],
  'lua-09': [
    /^\s*print\s*\(\s*string\s*\.\s*upper\s*\(\s*(?:"arena"|'arena')\s*\)\s*\)\s*$/,
    /^\s*local\s+word\s*=\s*(?:"arena"|'arena')\s*\r?\n\s*print\s*\(\s*string\s*\.\s*upper\s*\(\s*word\s*\)\s*\)\s*$/
  ],
  'lua-10': [/^\s*local\s+function\s+add\s*\(\s*a\s*,\s*b\s*\)\s*\r?\n\s*return\s+a\s*\+\s*b\s*\r?\n\s*end\s*\r?\n\s*print\s*\(\s*add\s*\(\s*7\s*,\s*5\s*\)\s*\)\s*$/]
};

function stripComments(source, lang) {
  const marker = lang === 'python' ? '#' : '--';
  let output = '';
  let quote = null;
  let escaped = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      output += char;
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      output += char;
      continue;
    }
    if (source.startsWith(marker, i)) {
      while (i < source.length && source[i] !== '\n') i += 1;
      if (i < source.length) output += '\n';
      continue;
    }
    output += char;
  }
  return output.replace(/\r\n/g, '\n').trim();
}

function verifySourceSolution(lang, puzzleId, sourceCode) {
  if ((lang !== 'python' && lang !== 'lua') || typeof sourceCode !== 'string' || sourceCode.length < 1 || sourceCode.length > 4000) return false;
  const patterns = (lang === 'python' ? PYTHON : LUA)[puzzleId];
  if (!patterns) return false;
  const clean = stripComments(sourceCode, lang);
  if (!clean || clean.length > 4000) return false;
  return patterns.some(pattern => pattern.test(clean));
}

module.exports = { verifySourceSolution, stripComments };
