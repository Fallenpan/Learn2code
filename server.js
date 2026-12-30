const path = require('path');
const fs = require('fs');
const http = require('http');
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const { Server } = require('socket.io');
const { verifySourceSolution } = require('./solution-validator');

const PORT = Number(process.env.PORT || 3000);
const SUPABASE_URL = String(process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

fs.mkdirSync(DATA_DIR, { recursive: true });

const initialDb = { users: [] };
let db = initialDb;
try {
  if (fs.existsSync(DB_FILE)) db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
} catch (err) {
  console.error('Could not read database. Starting with an empty database:', err.message);
}
function saveDb() {
  const temp = DB_FILE + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(db, null, 2));
  fs.renameSync(temp, DB_FILE);
}

const puzzles = {
  python: [
    { id: 'py-01', title: 'Hello, world', difficulty: 'Beginner', description: 'Write a command that displays Hello, world! on the screen.', hint: 'Use print("Hello, world!").', starter: `# Display Hello, world! on the screen
`, expected: 'Hello, world!' },
    { id: 'py-02', title: 'Say hello in Thai', difficulty: 'Beginner', description: 'Display the text สวัสดี Python.', hint: 'Put the Thai text inside quotation marks.', starter: `# Display the Thai text สวัสดี Python.
`, expected: 'สวัสดี Python' },
    { id: 'py-03', title: 'Let Python calculate', difficulty: 'Easy', description: 'Calculate 2 + 3 and display the result.', hint: 'Try print(2 + 3). ', starter: `# Calculate 2 + 3 and display the result.
`, expected: '5' },
    { id: 'py-04', title: 'Multiply two numbers', difficulty: 'Easy', description: 'Display the result of 4 multiplied by 3.', hint: 'Use the * operator.', starter: `# Multiply 4 by 3 and display the result.
`, expected: '12' },
    { id: 'py-05', title: 'Count the letters', difficulty: 'Easy', description: 'Display the number of characters in the word code.', hint: 'Use len() to count the characters.', starter: `word = "code"
# Display the number of characters in word.
`, expected: '4' },
    { id: 'py-06', title: 'Count with a loop', difficulty: 'Easy', description: 'Use a loop to display 1, 2, and 3 on separate lines.', hint: 'Try range(1, 4).', starter: `# Use a loop to display 1, 2, and 3 on separate lines.
`, expected: '1\n2\n3' },
    { id: 'py-07', title: 'Add a list of numbers', difficulty: 'Easy', description: 'Display the sum of 2, 4, and 6.', hint: 'Use sum() with a list.', starter: `numbers = [2, 4, 6]
# Display the sum of the numbers.
`, expected: '12' },
    { id: 'py-08', title: 'Make a decision', difficulty: 'Easy', description: 'Set score to 75 and display Pass when score is at least 50.', hint: 'Use an if statement and print("Pass").', starter: `score = 75
# Display Pass when score is at least 50.
`, expected: 'Pass' },
    { id: 'py-09', title: 'Change text to uppercase', difficulty: 'Easy', description: 'Display ARENA in uppercase letters.', hint: 'Use the .upper() string method.', starter: `word = "arena"
# Display word in uppercase.
`, expected: 'ARENA' },
    { id: 'py-10', title: 'Write a function', difficulty: 'Challenge', description: 'Create add(a, b) and display the result of add(7, 5).', hint: 'Return a + b from the function.', starter: `def add(a, b):
    # Return the sum of a and b.
    pass

# Display add(7, 5).
`, expected: '12' }
  ],
  lua: [
    { id: 'lua-01', title: 'Hello, Lua', difficulty: 'Beginner', description: 'Display Hello, Lua! on the screen.', hint: 'In Lua, use print("Hello, Lua!").', starter: `-- Display Hello, Lua! on the screen.
`, expected: 'Hello, Lua!' },
    { id: 'lua-02', title: 'Thai text', difficulty: 'Beginner', description: 'Display the text สวัสดี Lua.', hint: 'Put the text inside quotation marks.', starter: `-- Display the Thai text สวัสดี Lua.
`, expected: 'สวัสดี Lua' },
    { id: 'lua-03', title: 'Calculate with Lua', difficulty: 'Easy', description: 'Calculate 6 + 4 and display the result.', hint: 'Try print(6 + 4). ', starter: `-- Calculate 6 + 4 and display the result.
`, expected: '10' },
    { id: 'lua-04', title: 'Multiply two numbers', difficulty: 'Easy', description: 'Display the result of 4 multiplied by 3.', hint: 'Use the * operator.', starter: `-- Multiply 4 by 3 and display the result.
`, expected: '12' },
    { id: 'lua-05', title: 'Count the letters', difficulty: 'Easy', description: 'Display the number of characters in the word code.', hint: 'In Lua, # returns the length of a string.', starter: `local word = "code"
-- Display the number of characters in word.
`, expected: '4' },
    { id: 'lua-06', title: 'Count with a loop', difficulty: 'Easy', description: 'Use a loop to display 1, 2, and 3 on separate lines.', hint: 'Use a numeric for loop from 1 to 3.', starter: `-- Use a numeric for loop to display 1, 2, and 3.
`, expected: '1\n2\n3' },
    { id: 'lua-07', title: 'Add a table of numbers', difficulty: 'Easy', description: 'Display the sum of 2, 4, and 6 from a table.', hint: 'Loop through the table with ipairs().', starter: `local values = {2, 4, 6}
-- Add the values and display their sum.
`, expected: '12' },
    { id: 'lua-08', title: 'Make a decision', difficulty: 'Easy', description: 'Set score to 75 and display Pass when score is at least 50.', hint: 'Use if, then, else, and end.', starter: `local score = 75
-- Display Pass when score is at least 50.
`, expected: 'Pass' },
    { id: 'lua-09', title: 'Change text to uppercase', difficulty: 'Easy', description: 'Display ARENA in uppercase letters.', hint: 'Use string.upper().', starter: `local word = "arena"
-- Display word in uppercase.
`, expected: 'ARENA' },
    { id: 'lua-10', title: 'Write a function', difficulty: 'Challenge', description: 'Create add(a, b) and display the result of add(7, 5).', hint: 'Return a + b from the function.', starter: `local function add(a, b)
    -- Return the sum of a and b.
end

-- Display add(7, 5).
`, expected: '12' }
  ],
  block: [
    { id: 'bl-01', title: 'Make the character say hello', difficulty: 'Beginner', description: 'Arrange blocks so the character says HELLO after the program starts.', hint: 'Start the program first, then add the say command.', expectedBlocks: ['start', 'say'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'say', label: 'Say HELLO', color: 'blue' }, { id: 'jump', label: 'Jump', color: 'orange' }, { id: 'turn', label: 'Turn 90°', color: 'green' }] },
    { id: 'bl-02', title: 'Move and turn', difficulty: 'Easy', description: 'Start the program, move 10 steps, then turn 90 degrees.', hint: 'Use this order: start → move → turn.', expectedBlocks: ['start', 'move', 'turn'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'turn', label: 'Turn 90°', color: 'green' }, { id: 'say', label: 'Say HELLO', color: 'orange' }] },
    { id: 'bl-03', title: 'Use a repeat block', difficulty: 'Challenge', description: 'Start the program, then repeat the move 10 steps command three times.', hint: 'Use start, repeat 3 times, then move.', expectedBlocks: ['start', 'repeat', 'move'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'repeat', label: 'Repeat 3 times', color: 'orange' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'turn', label: 'Turn 90°', color: 'green' }] },
    { id: 'bl-04', title: 'Wait before speaking', difficulty: 'Beginner', description: 'Start the program, wait one second, then say HELLO.', hint: 'Place wait between start and say.', expectedBlocks: ['start', 'wait', 'say'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'wait', label: 'Wait 1 second', color: 'orange' }, { id: 'say', label: 'Say HELLO', color: 'blue' }, { id: 'jump', label: 'Jump', color: 'green' }] },
    { id: 'bl-05', title: 'Move, then repeat', difficulty: 'Easy', description: 'Start the program, move 10 steps, then repeat the move three times.', hint: 'Put the first move before the repeat block.', expectedBlocks: ['start', 'move', 'repeat'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'repeat', label: 'Repeat 3 times', color: 'orange' }, { id: 'turn', label: 'Turn 90°', color: 'green' }] },
    { id: 'bl-06', title: 'Turn, move, and speak', difficulty: 'Easy', description: 'Start the program, turn 90 degrees, move 10 steps, then say HELLO.', hint: 'Use the order shown in the description.', expectedBlocks: ['start', 'turn', 'move', 'say'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'turn', label: 'Turn 90°', color: 'green' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'say', label: 'Say HELLO', color: 'orange' }] },
    { id: 'bl-07', title: 'Repeat a turn', difficulty: 'Challenge', description: 'Start the program, repeat a turn 90 degrees three times, then move 10 steps.', hint: 'Place repeat before turn and move after it.', expectedBlocks: ['start', 'repeat', 'turn', 'move'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'repeat', label: 'Repeat 3 times', color: 'orange' }, { id: 'turn', label: 'Turn 90°', color: 'green' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }] },
    { id: 'bl-08', title: 'Move twice, then speak', difficulty: 'Easy', description: 'Start the program, move 10 steps twice, then say HELLO.', hint: 'The move block should appear twice before say.', expectedBlocks: ['start', 'move', 'move', 'say'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'say', label: 'Say HELLO', color: 'orange' }, { id: 'turn', label: 'Turn 90°', color: 'green' }] },
    { id: 'bl-09', title: 'Repeat, turn, and move', difficulty: 'Challenge', description: 'Start the program, repeat the turn three times, then move 10 steps.', hint: 'Start → repeat → turn → move.', expectedBlocks: ['start', 'repeat', 'turn', 'move'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'repeat', label: 'Repeat 3 times', color: 'orange' }, { id: 'turn', label: 'Turn 90°', color: 'green' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }] },
    { id: 'bl-10', title: 'Say hello after moving', difficulty: 'Beginner', description: 'Start the program, move 10 steps, then say HELLO.', hint: 'Put move between start and say.', expectedBlocks: ['start', 'move', 'say'], blockOptions: [{ id: 'start', label: 'When program starts', color: 'purple' }, { id: 'move', label: 'Move 10 steps', color: 'blue' }, { id: 'say', label: 'Say HELLO', color: 'orange' }, { id: 'wait', label: 'Wait 1 second', color: 'green' }] }
  ]
};

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 16 * 1024, perMessageDeflate: false });
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: '40kb' }));
// Set TRUST_PROXY_HOPS=1 only when running behind one trusted reverse proxy.
if (process.env.TRUST_PROXY_HOPS) app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS));
app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: true, legacyHeaders: false }));
app.use(express.static(path.join(__dirname, 'public')));

function extractAccessToken(req) {
  const value = req.headers.authorization || '';
  const match = value.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

async function persistSupabaseProfile(userId, patch) {
  if (!SUPABASE_SERVICE_ROLE_KEY) return false;
  const response = await fetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`, {
    method: 'PATCH',
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify(patch)
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('Could not persist player data:', response.status, detail.slice(0, 250));
    return false;
  }
  return true;
}
function persistProgress(user) {
  return persistSupabaseProfile(user.id, { progress: user.progress });
}

async function resolveSupabaseUser(accessToken) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !accessToken) return null;
  const timeout = AbortSignal.timeout(8000);
  const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${accessToken}`, Accept: 'application/json' };
  const authResponse = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers, signal: timeout });
  if (!authResponse.ok) return null;
  const authUser = await authResponse.json();
  if (!authUser?.id || !authUser?.email) return null;
  const profileUrl = new URL(`${SUPABASE_URL}/rest/v1/profiles`);
  profileUrl.searchParams.set('select', 'id,username,display_name,email,role,is_owner,banned_at,cheat_flags,rating,progress,preferred_language');
  profileUrl.searchParams.set('id', `eq.${authUser.id}`);
  const profileResponse = await fetch(profileUrl, { headers, signal: timeout });
  if (!profileResponse.ok) {
    const detail = await profileResponse.text().catch(() => '');
    console.error('Could not load the signed-in profile:', profileResponse.status, detail.slice(0, 300));
    return null;
  }
  const rows = await profileResponse.json();
  const profile = Array.isArray(rows) ? rows[0] : null;
  const username = profile?.username || authUser.user_metadata?.username;
  if (!profile || !username) return null;
  if (profile.banned_at) {
    const error = new Error('This Codecraft Arena account is suspended. Contact a DEV for help.');
    error.statusCode = 403;
    error.code = 'ACCOUNT_BANNED';
    throw error;
  }
  let user = db.users.find(item => item.id === authUser.id);
  const profileProgress = profile.progress && typeof profile.progress === 'object'
    ? profile.progress : { python: [], lua: [], block: [], lessons: [] };
  if (!user) {
    user = {
      id: authUser.id, username, email: authUser.email.toLowerCase(),
      displayName: profile.display_name || username,
      rating: Math.max(100, Number(SUPABASE_SERVICE_ROLE_KEY ? (profile.rating || 200) : 200)),
      role: profile.role || 'player', isOwner: Boolean(profile.is_owner), cheatFlags: Number(profile.cheat_flags || 0),
      progress: profileProgress,
      settings: { preferredLanguage: profile.preferred_language || 'Python', soundEffects: true, compactLayout: false, showTips: true },
      createdAt: authUser.created_at || new Date().toISOString()
    };
    db.users.push(user);
    saveDb();
  } else {
    user.username = username;
    user.email = authUser.email.toLowerCase();
    user.displayName = profile.display_name || user.displayName || username;
    user.role = profile.role || 'player';
    user.isOwner = Boolean(profile.is_owner);
    user.cheatFlags = Number(profile.cheat_flags || 0);
    user.rating = Math.max(100, Number(SUPABASE_SERVICE_ROLE_KEY ? (profile.rating || user.rating || 200) : (user.rating || 200)));
    if (SUPABASE_SERVICE_ROLE_KEY) user.progress = profileProgress;
    user.progress.python ||= []; user.progress.lua ||= []; user.progress.block ||= []; user.progress.lessons ||= [];
    user.settings ||= { preferredLanguage: profile.preferred_language || 'Python', soundEffects: true, compactLayout: false, showTips: true };
    if (profile.preferred_language) user.settings.preferredLanguage = profile.preferred_language;
  }
  return user;
}

async function getUserFromRequest(req) {
  const token = extractAccessToken(req);
  if (!token) return null;
  const user = await resolveSupabaseUser(token);
  if (user) req.accessToken = token;
  return user;
}

async function requireAuth(req, res, next) {
  try {
    const user = await getUserFromRequest(req);
    if (!user) return res.status(401).json({ error: 'Please sign in with a confirmed Codecraft Arena account.' });
    req.user = user;
    next();
  } catch (error) {
    console.error('Authentication check failed:', error.message);
    return res.status(error.statusCode || 503).json({ error: error.message || 'Account service is temporarily unavailable. Please try again.' });
  }
}
function publicUser(user) {
  return { id: user.id, username: user.username, displayName: user.displayName || user.username, rating: user.rating, progress: user.progress, settings: user.settings, role: user.role || 'player', isOwner: Boolean(user.isOwner), cheatFlags: Number(user.cheatFlags || 0) }; 
}
function cleanPuzzle(p) {
  const { expected, expectedBlocks, ...publicData } = p;
  return publicData;
}
function nextPuzzle(user, lang) {
  const list = puzzles[lang] || [];
  const completed = new Set(user?.progress?.[lang] || []);
  return list.find(item => !completed.has(item.id)) || null;
}
function isAnswerCorrect(lang, puzzle, answer, sourceCode) {
  if (!puzzle) return false;
  if (lang === 'block') {
    return Array.isArray(answer) && JSON.stringify(answer) === JSON.stringify(puzzle.expectedBlocks);
  }
  // Do not trust browser-reported stdout. Verify the submitted source against
  // conservative, server-side solution patterns for these fixed starter challenges.
  // The server never executes untrusted Python/Lua source.
  return verifySourceSolution(lang, puzzle.id, sourceCode);
}
function progressIndex(user, lang) {
  return (user.progress && user.progress[lang] ? user.progress[lang].length : 0);
}
async function updateRating(user, amount) {
  user.rating = Math.max(100, Number(user.rating || 200) + amount);
  saveDb();
  await persistSupabaseProfile(user.id, { rating: user.rating });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'codecraft-arena', authConfigured: Boolean(SUPABASE_URL && SUPABASE_ANON_KEY), persistentPlayerData: Boolean(SUPABASE_SERVICE_ROLE_KEY) });
});
app.get('/api/me', async (req, res) => {
  try {
    const user = await getUserFromRequest(req);
    res.json({ user: user ? publicUser(user) : null });
  } catch (error) {
    console.error('Could not load current player:', error.message);
    res.status(error.statusCode || 503).json({ error: error.message || 'Could not load your account right now.' });
  }
});
app.get('/api/settings', requireAuth, (req, res) => {
  res.json({ settings: req.user.settings || { preferredLanguage: 'Python', soundEffects: true, compactLayout: false, showTips: true }, displayName: req.user.displayName || req.user.username });
});
app.patch('/api/settings', requireAuth, async (req, res) => {
  const body = req.body || {};
  const displayName = typeof body.displayName === 'string' ? body.displayName.trim().slice(0, 32) : (req.user.displayName || req.user.username);
  const preferredLanguage = ['Python', 'Lua', 'Block coding'].includes(body.preferredLanguage) ? body.preferredLanguage : (req.user.settings?.preferredLanguage || 'Python');
  const settings = {
    preferredLanguage,
    soundEffects: typeof body.soundEffects === 'boolean' ? body.soundEffects : Boolean(req.user.settings?.soundEffects),
    compactLayout: typeof body.compactLayout === 'boolean' ? body.compactLayout : Boolean(req.user.settings?.compactLayout),
    showTips: typeof body.showTips === 'boolean' ? body.showTips : req.user.settings?.showTips !== false
  };
  const response = await fetch(`${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(req.user.id)}`, {
    method: 'PATCH',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${req.accessToken}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({ display_name: displayName || req.user.username, preferred_language: preferredLanguage })
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('Profile preferences update failed:', response.status, detail.slice(0, 300));
    return res.status(502).json({ error: 'Could not save your profile preferences.' });
  }
  req.user.displayName = displayName || req.user.username;
  req.user.settings = settings;
  await persistSupabaseProfile(req.user.id, { display_name: req.user.displayName, preferred_language: preferredLanguage });
  saveDb();
  res.json({ user: publicUser(req.user) });
});
app.post('/api/lessons/complete', requireAuth, async (req, res) => {
  const index = Number(req.body?.lessonIndex);
  if (!Number.isInteger(index) || index < 0 || index >= 5) return res.status(400).json({ error: 'That lesson does not exist.' });
  req.user.progress.lessons ||= [];
  if (!req.user.progress.lessons.includes(index)) req.user.progress.lessons.push(index);
  saveDb();
  await persistProgress(req.user);
  res.json({ completed: req.user.progress.lessons.length, lessonIndex: index, progress: req.user.progress.lessons });
});
app.get('/api/leaderboard', async (_req, res) => {
  if (SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/profiles?select=username,rating&order=rating.desc&limit=10`, {
        headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` }
      });
      if (response.ok) {
        const rows = await response.json();
        return res.json({ players: rows.map((u, i) => ({ rank: i + 1, username: u.username, rating: Number(u.rating || 200) })) });
      }
    } catch (error) { console.error('Leaderboard query failed:', error.message); }
  }
  const players = [...db.users].sort((a, b) => b.rating - a.rating).slice(0, 10).map((u, i) => ({ rank: i + 1, username: u.username, rating: u.rating }));
  res.json({ players });
});
const issuedChallenges = new Map();
const submissionHistory = new Map();
function challengeKey(userId, lang) { return `${userId}:${lang}`; }
function issueChallenge(user, lang, puzzle) {
  if (!puzzle) return null;
  const token = crypto.randomUUID();
  issuedChallenges.set(challengeKey(user.id, lang), { token, puzzleId: puzzle.id, issuedAt: Date.now(), attempts: 0 });
  return token;
}
async function reportAntiCheat(user, accessToken, eventType, metadata = {}) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY || !accessToken) return;
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/codecraft-anticheat`, {
      method: 'POST',
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${accessToken}`, 'x-codecraft-internal-key': SUPABASE_SERVICE_ROLE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, metadata })
    });
    if (!response.ok) console.warn('Anti-cheat event was not recorded:', response.status);
    else if (user) user.cheatFlags = Number(user.cheatFlags || 0) + 1;
  } catch (error) { console.warn('Anti-cheat service unavailable:', error.message); }
}
function throttleSubmission(userId, scope) {
  const key = `${userId}:${scope}`;
  const now = Date.now();
  const recent = (submissionHistory.get(key) || []).filter(time => now - time < 30000);
  const tooFast = recent.length > 0 && now - recent[recent.length - 1] < 500;
  recent.push(now);
  submissionHistory.set(key, recent);
  return { tooFast, tooMany: recent.length > 12 };
}
app.get('/api/puzzles/:lang', requireAuth, (req, res) => {
  const lang = req.params.lang;
  if (!puzzles[lang]) return res.status(404).json({ error: 'Language or mode not found.' });
  const completedIds = req.user.progress[lang] || [];
  const current = nextPuzzle(req.user, lang);
  res.json({ puzzles: puzzles[lang].map(cleanPuzzle), completed: completedIds.length, total: puzzles[lang].length, current: current ? cleanPuzzle(current) : null, attemptToken: issueChallenge(req.user, lang, current) });
});
app.get('/api/puzzles/random/:lang', requireAuth, (req, res) => {
  const lang = req.params.lang;
  if (!puzzles[lang]) return res.status(404).json({ error: 'Language or mode not found.' });
  const completedIds = new Set(req.user.progress[lang] || []);
  const available = puzzles[lang].filter(item => !completedIds.has(item.id));
  const current = available.length ? available[Math.floor(Math.random() * available.length)] : null;
  res.json({ puzzles: puzzles[lang].map(cleanPuzzle), completed: completedIds.size, total: puzzles[lang].length, current: current ? cleanPuzzle(current) : null, random: true, attemptToken: issueChallenge(req.user, lang, current) });
});
app.post('/api/puzzles/check', requireAuth, rateLimit({ windowMs: 60 * 1000, limit: 35, standardHeaders: true, legacyHeaders: false }), async (req, res) => {
  const { lang, puzzleId, answer, attemptToken, sourceCode } = req.body || {};
  if (!puzzles[lang]) return res.status(400).json({ error: 'Invalid coding mode.' });
  const puzzle = puzzles[lang].find(item => item.id === puzzleId);
  if (!puzzle) return res.status(404).json({ error: 'Challenge not found.' });
  const issued = issuedChallenges.get(challengeKey(req.user.id, lang));
  if (!issued || issued.puzzleId !== puzzleId || !attemptToken || attemptToken !== issued.token) {
    await reportAntiCheat(req.user, req.accessToken, 'invalid_round_token', { mode: lang, puzzleId: String(puzzleId || '').slice(0, 24) });
    return res.status(409).json({ error: 'This challenge session expired. Reload the challenge and try again.' });
  }
  const throttle = throttleSubmission(req.user.id, `practice:${lang}`);
  if (throttle.tooFast || throttle.tooMany) {
    await reportAntiCheat(req.user, req.accessToken, 'submission_spam', { mode: lang, recentAttempts: 13 });
    return res.status(429).json({ error: 'Please slow down before submitting another answer.' });
  }
  if (lang !== 'block' && (typeof sourceCode !== 'string' || sourceCode.trim().length < 1 || sourceCode.length > 4000)) {
    await reportAntiCheat(req.user, req.accessToken, 'malformed_answer', { mode: lang, reason: 'missing_or_oversized_source' });
    return res.status(400).json({ error: 'Your code is missing or too long. Keep it under 4,000 characters.' });
  }
  if (lang === 'block' && (!Array.isArray(answer) || answer.length > 40)) {
    await reportAntiCheat(req.user, req.accessToken, 'malformed_answer', { mode: lang });
    return res.status(400).json({ error: 'Invalid block sequence.' });
  }
  if (typeof answer === 'string' && answer.length > 2000) return res.status(400).json({ error: 'Output is too long.' });
  req.user.progress[lang] ||= [];
  if (req.user.progress[lang].includes(puzzleId)) return res.status(409).json({ error: 'You have already completed this challenge.', completed: req.user.progress[lang].length, total: puzzles[lang].length });
  issued.attempts += 1;
  if (issued.attempts > 10) await reportAntiCheat(req.user, req.accessToken, 'submission_spam', { mode: lang, attempts: issued.attempts });
  const correct = isAnswerCorrect(lang, puzzle, answer, sourceCode);
  if (!correct) return res.json({ correct: false, message: 'Not quite. Check your code and output, then try again.' });
  if (Date.now() - issued.issuedAt < 1200) await reportAntiCheat(req.user, req.accessToken, 'rapid_solve', { mode: lang, elapsedMs: Date.now() - issued.issuedAt, puzzleId });
  issuedChallenges.delete(challengeKey(req.user.id, lang));
  req.user.progress[lang].push(puzzle.id);
  saveDb();
  await persistProgress(req.user);
  const next = nextPuzzle(req.user, lang);
  res.json({ correct: true, message: 'Correct! Challenge completed.', completed: req.user.progress[lang].length, total: puzzles[lang].length, finished: !next, next: next ? cleanPuzzle(next) : null });
});

// Live 1v1 matchmaking. One point is awarded for the first valid solution to each round.
const queues = { python: [], lua: [], block: [] };
const matches = new Map();
function socketPublicPlayer(user) { return { id: user.id, username: user.username, rating: user.rating }; }
function sendFightState(match, event = 'fight:update') {
  const players = match.players.map(p => ({ ...socketPublicPlayer(db.users.find(u => u.id === p.userId)), score: p.score }));
  io.to(match.id).emit(event, { matchId: match.id, lang: match.lang, roundToken: match.roundToken, players, round: match.round + 1, puzzle: cleanPuzzle(puzzles[match.lang][match.round] || puzzles[match.lang][0]), finished: match.finished });
}
function leaveQueue(socketId) {
  for (const lang of Object.keys(queues)) queues[lang] = queues[lang].filter(item => item.socketId !== socketId);
}
function joinFight(socket, lang) {
  if (!queues[lang]) return socket.emit('fight:error', { message: 'Invalid coding mode.' });
  leaveQueue(socket.id);
  for (const key of Object.keys(queues)) queues[key] = queues[key].filter(item => item.userId !== socket.userId);
  const userId = socket.userId;
  if ([...matches.values()].some(m => m && !m.finished && m.players.some(p => p.userId === userId))) return socket.emit('fight:error', { message: 'You are already in a match.' });
  const opponentIndex = queues[lang].findIndex(item => item.userId !== userId);
  if (opponentIndex < 0) {
    queues[lang].push({ socketId: socket.id, userId });
    socket.emit('fight:waiting', { lang });
    return;
  }
  const opponent = queues[lang].splice(opponentIndex, 1)[0];
  const id = crypto.randomUUID();
  const match = { id, lang, round: 0, roundToken: crypto.randomUUID(), roundStartedAt: Date.now(), finished: false, players: [{ userId: opponent.userId, socketId: opponent.socketId, score: 0, solved: false }, { userId, socketId: socket.id, score: 0, solved: false }] };
  matches.set(id, match);
  socket.join(id);
  const opponentSocket = io.sockets.sockets.get(opponent.socketId);
  if (opponentSocket) opponentSocket.join(id);
  sendFightState(match, 'fight:matched');
}
async function handleFightSubmit(socket, payload) {
  try { await resolveSupabaseUser(socket.accessToken); }
  catch (error) { if (error.code === 'ACCOUNT_BANNED') { socket.emit('fight:error', { message: error.message }); socket.disconnect(true); return; } throw error; }
  const match = matches.get(payload && payload.matchId);
  if (!match || match.finished) return socket.emit('fight:error', { message: 'Match not found.' });
  const player = match.players.find(p => p.userId === socket.userId);
  if (!player || player.solved) return socket.emit('fight:error', { message: 'You already submitted this round or are not part of this match.' });
  if (!payload.roundToken || payload.roundToken !== match.roundToken) {
    const user = db.users.find(item => item.id === socket.userId);
    await reportAntiCheat(user, socket.accessToken, 'invalid_round_token', { mode: match.lang, matchId: match.id });
    return socket.emit('fight:error', { message: 'That round has expired. Wait for the next challenge.' });
  }
  const throttle = throttleSubmission(socket.userId, `fight:${match.id}`);
  if (throttle.tooFast || throttle.tooMany) {
    const user = db.users.find(item => item.id === socket.userId);
    await reportAntiCheat(user, socket.accessToken, 'submission_spam', { mode: match.lang, matchId: match.id });
    return socket.emit('fight:error', { message: 'Slow down before submitting again.' });
  }
  if (match.lang !== 'block' && (typeof payload.sourceCode !== 'string' || payload.sourceCode.trim().length < 1 || payload.sourceCode.length > 4000)) {
    const user = db.users.find(item => item.id === socket.userId);
    await reportAntiCheat(user, socket.accessToken, 'malformed_answer', { mode: match.lang, matchId: match.id });
    return socket.emit('fight:error', { message: 'Invalid code submission.' });
  }
  if (match.lang === 'block' && (!Array.isArray(payload.answer) || payload.answer.length > 40)) return socket.emit('fight:error', { message: 'Invalid block sequence.' });
  if (match.lang !== 'block' && (typeof payload.answer !== 'string' || payload.answer.length > 2000)) return socket.emit('fight:error', { message: 'Invalid output.' });
  const puzzle = puzzles[match.lang][match.round];
  if (!puzzle || payload.puzzleId !== puzzle.id || !isAnswerCorrect(match.lang, puzzle, payload.answer, payload.sourceCode)) {
    socket.emit('fight:wrong', { message: 'That answer is not correct yet. Try again!' }); return;
  }
  if (Date.now() - match.roundStartedAt < 1200) {
    const user = db.users.find(item => item.id === socket.userId);
    await reportAntiCheat(user, socket.accessToken, 'rapid_solve', { mode: match.lang, elapsedMs: Date.now() - match.roundStartedAt, matchId: match.id });
  }
  player.solved = true;
  player.score += 1;
  const winner = player.score >= 6;
  if (winner) {
    match.finished = true;
    const winningUser = db.users.find(u => u.id === player.userId);
    if (winningUser) await updateRating(winningUser, 8);
    const players = match.players.map(p => ({ ...socketPublicPlayer(db.users.find(u => u.id === p.userId)), score: p.score }));
    io.to(match.id).emit('fight:finished', { matchId: match.id, players, winnerId: player.userId, ratingGain: 8 });
  } else {
    const players = match.players.map(p => ({ ...socketPublicPlayer(db.users.find(u => u.id === p.userId)), score: p.score }));
    io.to(match.id).emit('fight:point', { matchId: match.id, players, pointFor: player.userId, nextRound: match.round + 2 });
    match.round = (match.round + 1) % puzzles[match.lang].length;
    match.roundToken = crypto.randomUUID();
    match.roundStartedAt = Date.now();
    match.players.forEach(p => { p.solved = false; });
    setTimeout(() => { if (!match.finished) sendFightState(match, 'fight:next'); }, 1200);
  }
}

const socketConnectionAttempts = new Map();
io.use(async (socket, next) => {
  const forwarded = socket.handshake.headers['x-forwarded-for'];
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') || socket.handshake.address || 'unknown';
  const now = Date.now();
  const recent = (socketConnectionAttempts.get(ip) || []).filter(time => now - time < 15 * 60 * 1000);
  if (recent.length >= 30) return next(new Error('Too many connection attempts. Please try again later.'));
  recent.push(now);
  socketConnectionAttempts.set(ip, recent);
  try {
    const accessToken = socket.handshake.auth?.accessToken;
    const user = await resolveSupabaseUser(accessToken);
    if (!user) return next(new Error('Please sign in with a confirmed account first.'));
    socket.userId = user.id;
    socket.accessToken = accessToken;
    next();
  } catch (error) {
    console.error('Socket authentication failed:', error.message);
    next(new Error('Your session could not be verified. Please sign in again.'));
  }
});
io.on('connection', socket => {
  socket.on('fight:join', ({ lang } = {}) => joinFight(socket, lang));
  socket.on('fight:leave', () => {
    leaveQueue(socket.id);
    socket.emit('fight:left');
  });
  socket.on('fight:submit', payload => { handleFightSubmit(socket, payload || {}).catch(error => { console.error('Fight submission failed:', error.message); socket.emit('fight:error', { message: 'Could not check that submission. Please try again.' }); }); });
  socket.on('disconnect', () => {
    leaveQueue(socket.id);
    for (const [matchId, match] of matches.entries()) {
      if (!match || match.finished) continue;
      if (!match.players.some(player => player.socketId === socket.id)) continue;
      match.finished = true;
      socket.to(matchId).emit('fight:error', { message: 'Your opponent disconnected. The match was closed.' });
      matches.delete(matchId);
    }
  });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
server.listen(PORT, () => console.log(`Codecraft Arena listening on port ${PORT}`));
