// Keep the primary entry buttons responsive even if later page setup encounters an error.
document.addEventListener('click', event => {
  const button = event.target.closest('#get-started, #login-open, #signup-open, #cta-signup');
  if (!button) return;
  event.preventDefault();
  if (button.id === 'login-open') openAuth('login');
  else if (button.id === 'signup-open' || button.id === 'cta-signup') state.user ? setView('dashboard') : openAuth('register');
  else state.user ? setView('dashboard') : openAuth('register');
});

// Codecraft Arena interface language switcher (English / Thai).
(() => {
  const translations = {"Start with tiny programs, turn ideas into mini projects, and test your skills in friendly coding challenges. No experience needed.":"เริ่มจากโปรแกรมสั้น ๆ เปลี่ยนไอเดียเป็นโปรเจกต์เล็ก ๆ และลองทักษะผ่านโจทย์สนุก ๆ ไม่จำเป็นต้องมีประสบการณ์","No experience needed · Learn by trying":"ไม่ต้องมีประสบการณ์ · เรียนรู้จากการลองทำ","Try an idea, run your code, spot what went wrong, and make it work.":"ลองไอเดีย กดรันโค้ด หาจุดที่ผิด แล้วแก้ให้ทำงานได้","Start with readable code and learn how to make useful little programs.":"เริ่มด้วยโค้ดที่อ่านง่าย แล้วเรียนรู้การสร้างโปรแกรมเล็ก ๆ ที่ใช้งานได้","Try a simple language often used for game logic and small scripts.":"ลองภาษาเรียบง่ายที่นิยมใช้กับตรรกะเกมและสคริปต์ขนาดเล็ก","Build a set of instructions by connecting blocks. Great for learning the order of actions.":"ต่อบล็อกคำสั่งเข้าด้วยกัน เหมาะสำหรับเรียนรู้ลำดับการทำงาน","Get the same puzzle as another player. Solve it first to score, and be the first to reach six points.":"รับโจทย์เดียวกับผู้เล่นอีกคน ใครแก้ได้ก่อนจะได้คะแนน และใครถึงหกคะแนนก่อนเป็นผู้ชนะ","Your first three steps.":"สามก้าวแรกของคุณ","Keep your lessons and challenge progress on your account.":"บันทึกบทเรียนและความคืบหน้าของโจทย์ไว้ในบัญชี","Learn one idea, try it in the editor, then solve a short mission.":"เรียนรู้ทีละแนวคิด ทดลองในตัวแก้ไขโค้ด แล้วทำภารกิจสั้น ๆ","Try a live match when another player is online in the same mode.":"ลองแข่งสดเมื่อมีผู้เล่นอีกคนออนไลน์ในโหมดเดียวกัน","Pick one small goal. A lesson, a puzzle, or a match all count as progress.":"เลือกเป้าหมายเล็ก ๆ สักอย่าง จะเรียนหนึ่งบท แก้โจทย์ หรือแข่งหนึ่งรอบก็นับเป็นความก้าวหน้า","One mission at a time.":"ทำทีละภารกิจ","Try a lesson, solve a mission, or practise one more time. You do not need to rush.":"ลองเรียนหนึ่งบท ทำภารกิจหนึ่งข้อ หรือฝึกอีกครั้ง ไม่ต้องรีบ","Five short lessons take you from your first command to loops.":"บทเรียนสั้น ๆ ห้าบทจะพาคุณจากคำสั่งแรกไปจนถึงการใช้ลูป","Try a mission. Make it work.":"ลองทำภารกิจ แล้วทำให้มันสำเร็จ","Pick Python, Lua, or blocks. Run your idea, check your answer, and move to the next mission.":"เลือก Python, Lua หรือบล็อก ทดลองรัน ตรวจคำตอบ แล้วไปภารกิจถัดไป","Pick a coach topic and ask a question. You will get a simple explanation and something to try.":"เลือกหัวข้อของโค้ชแล้วถามคำถาม คุณจะได้คำอธิบายง่าย ๆ พร้อมสิ่งที่ลองทำได้","These coaches use built-in learning hints. They are not live AI chatbots.":"โค้ชเหล่านี้ใช้คำแนะนำที่เตรียมไว้ ไม่ใช่แชตบอต AI แบบสด","Find quick answers about your account, coding missions, lessons, and matches.":"ค้นหาคำตอบเกี่ยวกับบัญชี ภารกิจเขียนโค้ด บทเรียน และการแข่งขัน","Both players get the same mission. The first correct solution scores a point. First to six wins.":"ผู้เล่นทั้งสองได้รับภารกิจเดียวกัน คนที่แก้ถูกก่อนจะได้หนึ่งคะแนน ใครถึงหกคะแนนก่อนเป็นผู้ชนะ","You will be matched when another player joins the same coding mode.":"ระบบจะจับคู่เมื่อมีผู้เล่นอีกคนเข้าร่วมโหมดเขียนโค้ดเดียวกัน","The winner earns 8 ELO points.":"ผู้ชนะจะได้รับ 8 คะแนน ELO","Your first program":"โปรแกรมแรกของคุณ","Give instructions in order":"เรียงลำดับคำสั่ง","Store your game data":"เก็บข้อมูลเกมของคุณ","Make choices":"สร้างเงื่อนไขตัดสินใจ","Repeat tasks":"ทำงานซ้ำด้วยลูป",
    "Home":"หน้าแรก","Dashboard":"แดชบอร์ด","Learn":"เรียนรู้","Random Puzzles":"โจทย์สุ่ม","Practice":"ฝึกเขียนโค้ด","Coaches":"โค้ช","1v1 Arena":"สนามประลอง 1v1","Help":"ช่วยเหลือ","Settings":"ตั้งค่า","DEV Console":"คอนโซล DEV",
    "Sign In":"เข้าสู่ระบบ","Sign Up":"สมัครสมาชิก","Sign Out":"ออกจากระบบ","Get Started ":"เริ่มต้นใช้งาน ","Explore Features ":"ดูฟีเจอร์ ","No experience needed · Learn by trying":"ไม่ต้องมีประสบการณ์ · เรียนรู้จากการลองทำ","LEARN • BUILD • COMPETE":"เรียนรู้ • สร้างสรรค์ • แข่งขัน",
    "Your next move":"ก้าวต่อไปของคุณ","starts with code.":"เริ่มต้นด้วยโค้ด","Learn to code, solve hands-on challenges, and sharpen your skills. Start as a beginner, build real confidence, and challenge other players in the arena.":"เรียนเขียนโค้ด ลงมือแก้โจทย์ และพัฒนาทักษะของคุณ เริ่มจากพื้นฐาน สร้างความมั่นใจ แล้วไปท้าทายผู้เล่นคนอื่นในสนามประลอง",
    "Learn by doing.":"เรียนรู้ด้วยการลงมือทำ","Go beyond reading. Write code, run it, and see what happens.":"มากกว่าแค่อ่าน ลองเขียนโค้ด กดรัน แล้วดูผลลัพธ์ด้วยตัวเอง",
    "YOUR CODING SPACE":"พื้นที่เขียนโค้ดของคุณ","Coding modes":"รูปแบบการเขียนโค้ด","Starter challenges":"โจทย์เริ่มต้น","Live challenges":"การแข่งขันสด",
    "CHOOSE YOUR PATH":"เลือกเส้นทางของคุณ","Choose your coding path.":"เลือกเส้นทางการเขียนโค้ด","Start with the language that fits you, then level up one challenge at a time.":"เริ่มจากภาษาที่เหมาะกับคุณ แล้วพัฒนาฝีมือทีละโจทย์",
    "Beginner friendly":"เหมาะสำหรับมือใหม่","Game friendly":"เหมาะกับการทำเกม","Visual learning":"เรียนรู้ผ่านภาพ","A friendly first language for problem-solving, automation, data, and AI.":"ภาษาเริ่มต้นที่เข้าใจง่าย เหมาะกับการแก้ปัญหา ระบบอัตโนมัติ ข้อมูล และ AI","A lightweight language for learning logic and building game scripts.":"ภาษาเรียบง่ายสำหรับฝึกตรรกะและเขียนสคริปต์เกม","Snap visual blocks together and learn programming logic without syntax stress.":"ลากบล็อกมาต่อกันเพื่อเรียนรู้ตรรกะการเขียนโปรแกรมโดยไม่ต้องกังวลเรื่องไวยากรณ์",
    "Explore Python ":"ดู Python ","Explore Lua ":"ดู Lua ","Explore Blocks ":"ดูบล็อก ","LEVEL UP TOGETHER":"พัฒนาฝีมือไปด้วยกัน","Practice solo.":"ฝึกคนเดียว","Compete together.":"แข่งขันไปด้วยกัน","Challenge another player with the same coding puzzle. Solve it first, score a point, and race to six.":"ท้าทายผู้เล่นอื่นด้วยโจทย์เดียวกัน ใครตอบถูกก่อนรับหนึ่งคะแนน แข่งขันให้ถึงหกคะแนน",
    "HOW IT WORKS":"วิธีใช้งาน","Three steps to your first win.":"สามขั้นตอนสู่ชัยชนะครั้งแรก","Start with the basics and build confidence at your own pace.":"เริ่มจากพื้นฐานและพัฒนาความมั่นใจในแบบของคุณ",
    "Create an account":"สร้างบัญชี","Save your progress, track your rating, and unlock the arena.":"บันทึกความคืบหน้า ติดตามคะแนน และปลดล็อกสนามประลอง","Learn and practice":"เรียนรู้และฝึกฝน","Follow lessons, write code, run it, and solve challenges.":"เรียนตามบท เขียนโค้ด กดรัน และแก้โจทย์","Challenge and grow":"ท้าทายและเติบโต","Match with other players, earn wins, and raise your ELO.":"แข่งกับผู้เล่นอื่น คว้าชัยชนะ และเพิ่มคะแนน ELO",
    "READY WHEN YOU ARE":"พร้อมเมื่อไหร่ก็เริ่มได้","Your first line":"โค้ดบรรทัดแรกของคุณ","starts here.":"เริ่มต้นที่นี่","Create your free account and step into Codecraft Arena.":"สร้างบัญชีฟรีแล้วเข้าสู่ Codecraft Arena",
    "YOUR ARENA":"สนามของคุณ","Your next challenge is waiting. Pick a mode and keep your streak going.":"โจทย์ถัดไปรอคุณอยู่ เลือกโหมดแล้วฝึกฝนต่อได้เลย","YOUR ELO RATING":"คะแนน ELO ของคุณ","Starting rating":"คะแนนเริ่มต้น",
    "Practice Lab":"ห้องฝึกเขียนโค้ด","Write Python, Lua, or build with blocks.":"เขียน Python, Lua หรือสร้างโปรแกรมด้วยบล็อก","Learn to Code":"เรียนเขียนโค้ด","Build strong foundations with guided lessons.":"สร้างพื้นฐานให้แข็งแกร่งด้วยบทเรียนแนะนำ","1v1 Fight Arena":"สนามต่อสู้ 1v1","Find an opponent and race to six points.":"หาคู่แข่งแล้วแข่งให้ถึงหกคะแนน",
    "LEARNING PATH":"เส้นทางการเรียนรู้","Learn step by step.":"เรียนรู้ทีละขั้นตอน","Build strong foundations with five guided lessons.":"สร้างพื้นฐานให้แข็งแกร่งด้วยบทเรียนแนะนำห้าบท",
    "PRACTICE LAB":"ห้องฝึกเขียนโค้ด","Write code. Solve problems.":"เขียนโค้ด แก้ปัญหา","Choose a language, run your solution, and unlock the next challenge.":"เลือกภาษา รันโค้ดของคุณ และปลดล็อกโจทย์ถัดไป","MODES":"โหมด","Pick a random challenge ↗":"สุ่มโจทย์ ↗","Code editor":"พื้นที่เขียนโค้ด","Visual blocks":"บล็อกภาพ","PROGRESS":"ความคืบหน้า","solved":"แก้แล้ว",
    "CODING COACHES":"โค้ชเขียนโค้ด","Find your way through it.":"หาคำตอบไปด้วยกัน","Choose one of 12 topic-focused coaches for a practical hint and a next step.":"เลือกโค้ชจาก 12 หัวข้อเพื่อรับคำแนะนำและแนวทางฝึกต่อ",
    "HELP CENTER":"ศูนย์ช่วยเหลือ","Need a hand?":"ต้องการความช่วยเหลือไหม","Search answers about accounts, coding practice, lessons, and matches.":"ค้นหาคำตอบเกี่ยวกับบัญชี การฝึกเขียนโค้ด บทเรียน และการแข่งขัน",
    "PLAYER PREFERENCES":"การตั้งค่าผู้เล่น","Make the arena yours.":"ปรับสนามให้เป็นแบบของคุณ","Update your profile and practice preferences.":"แก้ไขโปรไฟล์และการตั้งค่าการฝึก",
    "LIVE 1V1 BATTLE":"การแข่งขัน 1V1 สด","Fight ":"ต่อสู้ ","Arena":"อารีนา","Match in real time. Solve first to score. First to six points wins.":"แข่งขันแบบเรียลไทม์ ตอบถูกก่อนรับคะแนน ใครถึงหกคะแนนก่อนเป็นผู้ชนะ",
    "Ready to compete?":"พร้อมแข่งขันหรือยัง?","Choose a coding mode and find another player who is ready to solve the same challenge.":"เลือกโหมดเขียนโค้ดแล้วหาผู้เล่นที่พร้อมแก้โจทย์เดียวกัน","Find an opponent ":"หาคู่แข่ง ","BATTLE RULES":"กติกาการแข่งขัน","How it works":"วิธีเล่น","TOP PLAYERS":"ผู้เล่นยอดเยี่ยม","Leaderboard":"ตารางอันดับ",
    "Loading challenge…":"กำลังโหลดโจทย์…","Loading leaderboard…":"กำลังโหลดตารางอันดับ…","Loading permissions…":"กำลังโหลดสิทธิ์…","Loading player records…":"กำลังโหลดข้อมูลผู้เล่น…",
    "Preferred coding language":"ภาษาเขียนโค้ดที่ต้องการ","Sound effects":"เสียงเอฟเฟกต์","Interface sounds and match alerts":"เสียงของระบบและการแจ้งเตือนการแข่งขัน","Compact layout":"รูปแบบกะทัดรัด","Use tighter spacing in the app":"ลดระยะห่างภายในแอป","Helpful tips":"คำแนะนำ","Show hints in lessons and puzzles":"แสดงคำใบ้ในบทเรียนและโจทย์","Save changes →":"บันทึกการเปลี่ยนแปลง →",
    "Main navigation":"เมนูหลัก","Open menu":"เปิดเมนู","Search help topics…":"ค้นหาหัวข้อช่วยเหลือ…","Your coach's guidance will appear here.":"คำแนะนำจากโค้ชจะแสดงที่นี่","YOUR QUESTION":"คำถามของคุณ","Get a coaching hint →":"รับคำแนะนำจากโค้ช →",
    "Both players receive the same challenge.":"ผู้เล่นทั้งสองได้รับโจทย์เดียวกัน","The first correct answer earns one point.":"ผู้ที่ตอบถูกก่อนจะได้หนึ่งคะแนน","First player to six points wins.":"ผู้ที่ได้หกคะแนนก่อนเป็นผู้ชนะ","The winner earns 8 ELO.":"ผู้ชนะได้รับ 8 คะแนน ELO","ELO cannot fall below 100.":"คะแนน ELO จะไม่ต่ำกว่า 100","Every account starts at ":"ทุกบัญชีเริ่มต้นที่ "
  };
  const reverse = Object.fromEntries(Object.entries(translations).map(([en,th])=>[th,en]));
  const dict = { en: Object.fromEntries(Object.entries(reverse).map(([k,v])=>[k.trim(),v])), th: Object.fromEntries(Object.entries(translations).map(([k,v])=>[k.trim(),v])) };
  let language = (() => { try { return localStorage.getItem('codecraft-language') || (navigator.language?.toLowerCase().startsWith('th') ? 'th' : 'en'); } catch { return 'en'; } })();
  const original = new WeakMap();
  function translate(root = document) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,textarea,code,pre,.code-editor,.syntax-line,.code-lines')) continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;
      const key = original.get(node) || trimmed;
      const value = dict[language][key];
      if (value) {
        original.set(node, key);
        const translated = raw.replace(trimmed, value);
        // Avoid writing the same text again: the MutationObserver watches characterData.
        if (translated !== raw) node.nodeValue = translated;
      }
    }
    root.querySelectorAll?.('[placeholder],[aria-label],[title]').forEach(el => {
      for (const attr of ['placeholder','aria-label','title']) {
        if (!el.hasAttribute(attr)) continue;
        const key = el.dataset['i18n'+attr] || el.getAttribute(attr);
        if (dict[language][key]) { el.dataset['i18n'+attr] = key; el.setAttribute(attr, dict[language][key]); }
      }
    });
  }
  function setLanguage(next) {
    language = next === 'th' ? 'th' : 'en';
    try { localStorage.setItem('codecraft-language', language); } catch {}
    document.documentElement.lang = language;
    document.title = language === 'th' ? 'Codecraft Arena — เรียนรู้ สร้างสรรค์ แข่งขัน' : 'Codecraft Arena — Learn. Build. Fight.';
    translate();
    const picker = document.getElementById('codecraft-language');
    if (picker) picker.value = language;
  }
  function mount() {
    const actions = document.querySelector('.header-actions');
    if (!actions || document.getElementById('codecraft-language')) return;
    const style = document.createElement('style');
    style.textContent = '.language-switch-wrap{display:inline-flex;align-items:center;margin-right:8px}.language-switch{appearance:none;cursor:pointer;border:1px solid #465264;border-radius:8px;background:#19202E;color:#DCE2F6;padding:8px 10px;font:600 11px Ubuntu,sans-serif;outline:none}.language-switch:focus{border-color:#6CD3F7;box-shadow:0 0 0 2px #6CD3F733}@media(max-width:700px){.language-switch-wrap{margin-right:2px}.language-switch{padding:7px 8px;font-size:10px}}';
    document.head.append(style);
    const wrap = document.createElement('label');
    wrap.className = 'language-switch-wrap';
    wrap.setAttribute('aria-label','Website language');
    const picker = document.createElement('select');
    picker.id = 'codecraft-language';
    picker.className = 'language-switch';
    picker.innerHTML = '<option value="en">🇬🇧 EN</option><option value="th">🇹🇭 TH</option>';
    picker.addEventListener('change', () => setLanguage(picker.value));
    wrap.append(picker);
    actions.prepend(wrap);
    setLanguage(language);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') translate(record.target.parentElement || document);
        for (const node of record.addedNodes || []) if (node.nodeType === 1) translate(node);
      }
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})(); 

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const SUPABASE_URL = window.CODECRAFT_CONFIG?.supabaseUrl || '';
const SUPABASE_ANON_KEY = window.CODECRAFT_CONFIG?.supabaseAnonKey || '';
const rememberDevice = (() => {
  try { return localStorage.getItem('codecraft-remember-device') !== 'false'; } catch { return true; }
})();
const authStorage = {
  getItem(key) {
    try {
      if (localStorage.getItem('codecraft-remember-device') !== 'false') {
        const local = localStorage.getItem(key);
        if (local !== null) return local;
      }
      return sessionStorage.getItem(key);
    } catch { return null; }
  },
  setItem(key, value) {
    try {
      if (localStorage.getItem('codecraft-remember-device') !== 'false') {
        localStorage.setItem(key, value);
        sessionStorage.removeItem(key);
      } else {
        sessionStorage.setItem(key, value);
        localStorage.removeItem(key);
      }
    } catch (error) { console.warn('Could not save the sign-in session in this browser.', error); }
  },
  removeItem(key) {
    try { localStorage.removeItem(key); sessionStorage.removeItem(key); } catch {}
  }
};
const supabaseClient = window.supabase?.createClient && SUPABASE_URL && SUPABASE_ANON_KEY
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, storage: authStorage } })
  : null;
const state = {
  user: null,
  session: null,
  settings: null,
  activeCoach: 0,
  authMode: 'login',
  view: 'home',
  lang: 'python',
  playData: null,
  blockSequence: [],
  lastOutput: '',
  socket: null,
  fightLang: 'python',
  fightMatch: null,
  fightPuzzle: null,
  fightBlocks: []
};

const coaches = [
  { name: 'ไซนับ', initial: 'ซ', specialty: 'All coding tracks' },
  { name: 'PySage', initial: 'P', specialty: 'Python basics' },
  { name: 'LuaFox', initial: 'L', specialty: 'Lua scripts' },
  { name: 'BlockBuddy', initial: 'B', specialty: 'Block coding' },
  { name: 'AlgoKnight', initial: 'A', specialty: 'Algorithms and puzzles' },
  { name: 'LoopNinja', initial: 'N', specialty: 'Loops and iteration' },
  { name: 'ByteSpark', initial: 'S', specialty: 'Functions and returns' },
  { name: 'SyntaxOwl', initial: 'O', specialty: 'Debugging and errors' },
  { name: 'LogicLynx', initial: 'X', specialty: 'Conditions and logic' },
  { name: 'PixelBot', initial: 'G', specialty: 'Game programming' },
  { name: 'DataDrake', initial: 'D', specialty: 'Lists and arrays' },
  { name: 'StackCat', initial: 'C', specialty: 'Strings and text' }
];

const lessons = [
  { title: 'Your first program', intro: 'You are giving a tiny robot its first instruction. A computer follows code in the same way: it does exactly what you tell it, in the order you write it.', section: 'How programs work', bullets: ['A program is a list of instructions for a computer.', 'The computer does not guess what you mean, so be specific.', 'Split a big task into small steps you can test.'], example: "# Give your robot a message\nprint(\"Hello, world!\")", tip: 'Imagine a robot has never made a sandwich. What three clear instructions would you give it first?' },
  { title: 'Give instructions in order', intro: 'Imagine you are building a mini game intro. The player should see a welcome message, the rules, and then the start signal. The order matters.', section: 'Sequence matters', bullets: ['Most programs run one instruction after another.', 'Changing the order can change what the user sees.', 'Write the steps in plain language before coding.'], example: "print(\"Welcome, player!\")\nprint(\"Collect 5 stars.\")\nprint(\"Game starts now!\")", tip: 'Swap the first and last lines. Does the game intro still make sense?' },
  { title: 'Store your game data', intro: 'Your game needs to remember a player name and score. Variables let your program keep useful information and use it again later.', section: 'Three common data types', bullets: ['Strings store text, such as a player name.', 'Numbers store scores, lives, and other amounts.', 'Booleans store a yes/no value: True or False.'], example: "player = \"Mali\"\nscore = 10\nhas_key = True\nprint(player)\nprint(score)\nprint(has_key)", tip: 'If the player earns 5 more points, what line could update score?' },
  { title: 'Make choices with if and else', intro: 'A game needs to decide whether a player has enough points to unlock a door. Conditions let your code make that decision.', section: 'The if / else idea', bullets: ['if checks whether a condition is true.', 'The indented block runs when the condition is true.', 'else handles the other result.'], example: "score = 75\nif score >= 50:\n    print(\"Door unlocked!\")\nelse:\n    print(\"Find more points.\")", tip: 'Try changing the score to 49, then 50. Notice how >= includes 50?' },
  { title: 'Repeat tasks with loops', intro: 'Your game needs to show three stars. Instead of writing the same command three times, use a loop to repeat it for you.', section: 'Meet the for loop', bullets: ['A loop repeats a block of instructions.', 'Use range() when you know how many repeats you need.', 'Check the repeat count so the loop does not run too many or too few times.'], example: "for star in range(3):\n    print(\"Star collected!\")", tip: 'What would you change in range(3) to collect five stars instead?' }
];


function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add('hidden'), 3200);
}
async function api(url, options = {}) {
  if (!supabaseClient) throw new Error('The account service could not load. Refresh the page or check the Supabase client script.');
  const { data: { session } } = await supabaseClient.auth.getSession();
  state.session = session;
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (session?.access_token) headers.Authorization = `Bearer ${session.access_token}`;
  const response = await fetch(url, { ...options, credentials: 'same-origin', headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}
function syncHeader() {
  const loggedIn = Boolean(state.user);
  $('#login-open').classList.toggle('hidden', loggedIn);
  $('#signup-open').classList.toggle('hidden', loggedIn);
  $('#logout-button').classList.toggle('hidden', !loggedIn);
  $('#user-pill').classList.toggle('hidden', !loggedIn);
  $('#dashboard-nav')?.classList.toggle('hidden', !loggedIn);
  $('#header-dev-badge')?.classList.toggle('hidden', !loggedIn || state.user.role !== 'dev');
  $('#dev-nav')?.classList.toggle('hidden', !loggedIn || state.user.role !== 'dev');
  if (loggedIn) {
    $('#header-username').textContent = state.user.displayName || state.user.username;
    $('#header-rating').textContent = state.user.rating;
    $('#fight-rating').textContent = state.user.rating;
    if ($('#dashboard-rating')) $('#dashboard-rating').textContent = state.user.rating;
    if ($('#dashboard-username')) $('#dashboard-username').textContent = state.user.displayName || state.user.username;
  }
}
function openAuth(mode = 'login', after = null) {
  state.authMode = mode;
  state.afterAuth = after;
  renderAuthMode();
  $('#auth-message').textContent = '';
  $('#auth-modal').classList.remove('hidden');
  document.body.classList.add('auth-open');
  setTimeout(() => $(mode === 'register' ? '#auth-username' : '#auth-login').focus(), 50);
}
function closeAuth() { $('#auth-modal').classList.add('hidden'); document.body.classList.remove('auth-open'); }
function renderAuthMode() {
  const register = state.authMode === 'register';
  $$('.auth-switch button').forEach(button => button.classList.toggle('active', button.dataset.authMode === state.authMode));
  $('#auth-title').textContent = register ? 'Create your account' : 'Welcome back';
  $('#auth-subtitle').textContent = register ? 'Create an account to save your progress and enter the arena.' : 'Sign in to continue your coding journey.';
  $('#auth-eyebrow').textContent = register ? 'CREATE YOUR ACCOUNT' : 'WELCOME TO THE ARENA';
  $('#username-field').classList.toggle('hidden', !register);
  $('#login-field').classList.toggle('hidden', register);
  $('#email-field').classList.toggle('hidden', !register);
  $('#auth-password').autocomplete = register ? 'new-password' : 'current-password';
  $('#auth-submit').innerHTML = register ? 'Create Account <span>→</span>' : 'Sign In <span>→</span>';
}
function setView(view) {
  if (view === 'dev' && state.user?.role !== 'dev') { showToast('DEV access is required.'); return; }
  if (view !== 'home' && !state.user) {
    openAuth('login', () => setView(view));
    return;
  }
  state.view = view;
  const elementView = view === 'puzzles' ? 'play' : view;
  document.body.classList.toggle('app-mode', view !== 'home');
  document.body.classList.toggle('home-mode', view === 'home');
  $$('.view').forEach(el => el.classList.toggle('active', el.id === `${elementView}-view`));
  $$('.nav-link').forEach(el => el.classList.toggle('active', el.dataset.nav === view));
  $('.main-nav').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (view === 'dashboard') { $('#dashboard-username').textContent = state.user?.displayName || state.user?.username || 'coder'; $('#dashboard-rating').textContent = state.user?.rating || 200; }
  if (view === 'learn') renderLesson(0);
  if (view === 'play') loadPractice(state.lang);
  if (view === 'puzzles') loadRandomPractice(state.lang);
  if (view === 'fight') { refreshLeaderboard(); connectSocket(); }
  if (view === 'coaches') renderCoaches();
  if (view === 'help') bindHelpSearch();
  if (view === 'settings') loadSettings();
  if (view === 'dev') loadDevConsole();
}
function gatedAction(action) {
  if (!state.user) return openAuth('register', action);
  action?.();
}

// Code executes on the learner's device in an isolated Web Worker, not on this server.
const workerSource = `
let pyodidePromise;
let fengariPromise;
async function runPython(code) {
  if (!pyodidePromise) {
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
    pyodidePromise = loadPyodide();
  }
  const pyodide = await pyodidePromise;
  let output = '';
  pyodide.setStdout({ batched: text => { output += text + '\\n'; } });
  pyodide.setStderr({ batched: text => { output += text + '\\n'; } });
  try { await pyodide.runPythonAsync(code); return { ok: true, output: output.replace(/\\n$/, '') }; }
  catch (error) { return { ok: false, error: String(error), output }; }
}
async function runLua(code) {
  if (!fengariPromise) fengariPromise = import('https://esm.sh/fengari@0.1.4');
  const f = await fengariPromise;
  const { lua, lauxlib, lualib, to_luastring, to_jsstring } = f;
  const L = lauxlib.luaL_newstate();
  lualib.luaL_openlibs(L);
  let output = '';
  lua.lua_pushjsfunction(L, (state) => {
    const count = lua.lua_gettop(state); const parts = [];
    for (let i = 1; i <= count; i++) { const value = lua.lua_tolstring(state, i); parts.push(value ? to_jsstring(value) : 'nil'); }
    output += parts.join('\\t') + '\\n'; return 0;
  });
  lua.lua_setglobal(L, to_luastring('print'));
  let status = lauxlib.luaL_loadstring(L, to_luastring(code));
  if (status === lua.LUA_OK) status = lua.lua_pcall(L, 0, lua.LUA_MULTRET, 0);
  if (status !== lua.LUA_OK) { const err = lua.lua_tostring(L, -1); return { ok: false, error: err ? to_jsstring(err) : 'Lua error', output }; }
  return { ok: true, output: output.replace(/\\n$/, '') };
}
self.onmessage = async ({ data }) => {
  try { const result = data.lang === 'python' ? await runPython(data.code) : await runLua(data.code); self.postMessage(result); }
  catch (error) { self.postMessage({ ok: false, error: String(error), output: '' }); }
};`;
let codeWorker = null;
let codeWorkerUrl = null;
function getCodeWorker() {
  if (codeWorker) return codeWorker;
  if (!codeWorkerUrl) codeWorkerUrl = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
  codeWorker = new Worker(codeWorkerUrl);
  return codeWorker;
}
function executeCode(lang, code, timeout = 10000) {
  return new Promise(resolve => {
    const worker = getCodeWorker();
    let settled = false;
    const finish = result => {
      if (settled) return; settled = true; clearTimeout(timer);
      worker.removeEventListener('message', onMessage);
      resolve(result);
    };
    const onMessage = event => finish(event.data);
    const timer = setTimeout(() => {
      if (codeWorker) codeWorker.terminate();
      codeWorker = null;
      finish({ ok: false, error: 'The program took too long, so it was stopped to keep the page responsive.', output: '' });
    }, timeout);
    worker.addEventListener('message', onMessage, { once: true });
    worker.postMessage({ lang, code });
  });
}

function renderLesson(index) {
  const lesson = lessons[index];
  const completedLessons = state.user?.progress?.lessons || [];
  $('#lesson-progress-count').textContent = `${completedLessons.length} / ${lessons.length}`;
  $$('.lesson-nav').forEach(button => button.classList.toggle('active', Number(button.dataset.lesson) === index));
  $('#lesson-content').innerHTML = `
    <span class="lesson-kicker">LESSON ${String(index + 1).padStart(2, '0')} / 05</span>
    <h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.intro)}</p>
    <h3>${escapeHtml(lesson.section)}</h3>
    <ul>${lesson.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
    <div class="lesson-example">${escapeHtml(lesson.example)}</div>
    <div class="lesson-tip"><b>Think about it:</b> ${escapeHtml(lesson.tip)}</div>
    <div class="lesson-next"><span class="muted">${completedLessons.includes(index) ? 'Completed' : `Lesson ${index + 1} of ${lessons.length}`}</span><div><button class="button button-outline" id="complete-lesson" ${completedLessons.includes(index) ? 'disabled' : ''}>${completedLessons.includes(index) ? 'Completed ✓' : 'Mark complete'}</button> <button class="button button-primary" id="next-lesson" ${index === lessons.length - 1 ? 'disabled' : ''}>Next lesson <span>→</span></button></div></div>`;
  $('#next-lesson').addEventListener('click', () => renderLesson(Math.min(index + 1, lessons.length - 1)));
  $('#complete-lesson').addEventListener('click', async () => {
    try { const result = await api('/api/lessons/complete', { method: 'POST', body: JSON.stringify({ lessonIndex: index }) }); state.user.progress.lessons = result.progress; renderLesson(index); showToast('Lesson progress saved.'); }
    catch (error) { showToast(error.message); }
  });
}

async function loadPractice(lang) {
  state.lang = lang;
  state.randomMode = false;
  state.blockSequence = [];
  $$('.mode-button').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
  $('#challenge-card').innerHTML = '<div class="loading-state">Loading challenge…</div>';
  $('#workspace-card').innerHTML = '';
  try {
    state.playData = await api(`/api/puzzles/${lang}`);
    renderPractice();
  } catch (error) { $('#challenge-card').innerHTML = `<div class="empty-state">${escapeHtml(error.message)}</div>`; }
}
async function loadRandomPractice(lang) {
  state.lang = lang;
  state.randomMode = true;
  state.blockSequence = [];
  $$('.mode-button').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
  $('#challenge-card').innerHTML = '<div class="loading-state">Picking a random challenge…</div>';
  $('#workspace-card').innerHTML = '';
  try {
    state.playData = await api(`/api/puzzles/random/${lang}`);
    renderPractice();
  } catch (error) { $('#challenge-card').innerHTML = `<div class="empty-state">${escapeHtml(error.message)}</div>`; }
}
function renderPractice() {
  const data = state.playData;
  if (!data) return;
  $('#progress-count').textContent = `${data.completed}/${data.total}`;
  $('#progress-fill').style.width = `${Math.round((data.completed / data.total) * 100)}%`;
  $('#progress-caption').textContent = data.completed === data.total ? 'Amazing! You solved every challenge.' : 'Solve a challenge to unlock the next one.';
  const puzzle = data.current;
  if (data.completed >= data.total || !puzzle) {
    $('#challenge-card').innerHTML = `<div class="empty-state"><div style="font-size:34px;margin-bottom:12px">🏆</div><h2>Great work! You completed every challenge.</h2><p>Review a lesson or head to the Fight Arena for a match.</p><button class="button button-primary" id="go-fight">Go to Fight Arena →</button></div>`;
    $('#go-fight').addEventListener('click', () => setView('fight'));
    $('#workspace-card').innerHTML = '';
    return;
  }
  const label = { python: 'PYTHON', lua: 'LUA', block: 'BLOCK CODING' }[state.lang];
  $('#challenge-card').innerHTML = `<div class="challenge-top"><span class="challenge-number">${label} · ${state.randomMode ? 'RANDOM PICK' : `CHALLENGE ${String(data.completed + 1).padStart(2, '0')}`}</span><span class="difficulty">${escapeHtml(puzzle.difficulty)}</span></div><h2>${escapeHtml(puzzle.title)}</h2><p>${escapeHtml(puzzle.description)}</p><div class="hint-line"><b>Hint:</b> ${escapeHtml(puzzle.hint)}</div>`;
  if (state.lang === 'block') renderBlockWorkspace(puzzle, false);
  else renderCodeWorkspace(puzzle, false);
}
function renderCodeWorkspace(puzzle, isFight) {
  const container = isFight ? $('#fight-workspace') : $('#workspace-card');
  if (!container) return;
  const activeLang = isFight ? state.fightLang : state.lang;
  container.innerHTML = `<div class="editor-head"><b>Code editor</b><span>${activeLang === 'python' ? 'PYTHON 3' : 'LUA'} · EDITOR</span></div>
    <textarea id="code-input" class="code-editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code editor">${escapeHtml(puzzle.starter || '')}</textarea>
    <div class="editor-actions"><button class="button button-soft" id="run-code">▶ Run code</button><button class="button button-primary" id="${isFight ? 'submit-fight' : 'check-answer'}">${isFight ? 'Submit answer' : 'Check answer'} <span>→</span></button></div>
    <div class="output-panel"><div class="output-head"><span>OUTPUT</span><span id="output-state">READY</span></div><div class="output-text" id="output-text">Press Run code to see the output.</div></div><div id="answer-feedback"></div>`;
  $('#run-code', container).addEventListener('click', () => runEditorCode(container));
  if (isFight) $('#submit-fight', container).addEventListener('click', submitFightAnswer);
  else $('#check-answer', container).addEventListener('click', checkPracticeAnswer);
  $('#code-input', container).addEventListener('keydown', event => {
    if (event.key === 'Tab') { event.preventDefault(); const input = event.currentTarget; const start = input.selectionStart; const end = input.selectionEnd; input.setRangeText('    ', start, end, 'end'); }
  });
}
async function runEditorCode(container) {
  const code = $('#code-input', container).value;
  const outputNode = $('#output-text', container);
  const stateNode = $('#output-state', container);
  outputNode.textContent = 'Running…'; outputNode.classList.remove('error'); stateNode.textContent = 'RUNNING';
  const activeLang = container.id === 'fight-workspace' ? state.fightLang : state.lang;
  const result = await executeCode(activeLang, code);
  state.lastOutput = result.output || '';
  if (result.ok) { outputNode.textContent = result.output || '(No output)'; stateNode.textContent = 'DONE'; }
  else { outputNode.textContent = result.error || 'An error occurred'; outputNode.classList.add('error'); stateNode.textContent = 'ERROR'; }
  return result;
}
async function checkPracticeAnswer() {
  const container = $('#workspace-card');
  const result = await runEditorCode(container);
  if (!result.ok) { $('#answer-feedback').innerHTML = '<div class="success-banner" style="background:rgba(255,130,145,.07);border-color:rgba(255,130,145,.2);color:#ffabb4">Your program has an error. Fix it before checking your answer.</div>'; return; }
  await submitPracticeAnswer(result.output, $('#code-input', container).value);
}
async function submitPracticeAnswer(answer, sourceCode = '') {
  const puzzle = state.playData.current;
  try {
    const result = await api('/api/puzzles/check', { method: 'POST', body: JSON.stringify({ lang: state.lang, puzzleId: puzzle.id, answer, sourceCode, attemptToken: state.playData.attemptToken }) });
    if (!result.correct) { $('#answer-feedback').innerHTML = `<div class="success-banner" style="background:rgba(255,179,106,.07);border-color:rgba(255,179,106,.2);color:#ffd09f">${escapeHtml(result.message)}</div>`; return; }
    state.playData.completed = result.completed;
    $('#answer-feedback').innerHTML = `<div class="success-banner">✓ ${escapeHtml(result.message)} ${result.finished ? 'All challenges completed!' : 'Loading the next challenge…'}</div>`;
    showToast(result.finished ? 'All challenges completed!' : 'Correct! The next challenge is unlocked.');
    setTimeout(() => state.randomMode ? loadRandomPractice(state.lang) : loadPractice(state.lang), 950);
  } catch (error) { showToast(error.message); }
}
function renderBlockWorkspace(puzzle, isFight) {
  const container = isFight ? $('#fight-workspace') : $('#workspace-card');
  if (!container) return;
  const blocks = puzzle.blockOptions || [];
  const seq = isFight ? state.fightBlocks : state.blockSequence;
  container.innerHTML = `<div class="editor-head"><b>Block workspace</b><span>DRAG & DROP</span></div><div class="block-layout"><div class="block-area"><h4>BLOCK PALETTE · Drag blocks</h4><div class="block-palette" id="block-palette">${blocks.map(block => `<button draggable="true" class="code-block ${escapeHtml(block.color)}" data-block-id="${escapeHtml(block.id)}">${escapeHtml(block.label)}</button>`).join('')}</div></div><div class="block-area"><h4>YOUR PROGRAM · Sequence</h4><div class="workspace-drop" id="block-drop"><div class="workspace-placeholder">Drop blocks here or click a block on the left.</div></div></div></div><div class="editor-actions"><button class="button button-soft" id="clear-blocks">Clear blocks</button><button class="button button-primary" id="${isFight ? 'submit-fight' : 'check-answer'}">${isFight ? 'Submit answer' : 'Check answer'} <span>→</span></button></div><div id="answer-feedback"></div>`;
  const addBlock = id => { seq.push(id); updateBlockDrop(container, blocks, seq); };
  $$('.code-block', container).forEach(button => {
    button.addEventListener('click', () => addBlock(button.dataset.blockId));
    button.addEventListener('dragstart', event => { event.dataTransfer.setData('text/plain', button.dataset.blockId); });
  });
  const drop = $('#block-drop', container);
  drop.addEventListener('dragover', event => event.preventDefault());
  drop.addEventListener('drop', event => { event.preventDefault(); const id = event.dataTransfer.getData('text/plain'); if (blocks.some(block => block.id === id)) addBlock(id); });
  $('#clear-blocks', container).addEventListener('click', () => { seq.splice(0, seq.length); updateBlockDrop(container, blocks, seq); });
  if (isFight) $('#submit-fight', container).addEventListener('click', submitFightAnswer);
  else $('#check-answer', container).addEventListener('click', () => submitPracticeAnswer([...state.blockSequence]));
  updateBlockDrop(container, blocks, seq);
}
function updateBlockDrop(container, blocks, sequence) {
  const drop = $('#block-drop', container);
  if (!drop) return;
  if (!sequence.length) { drop.innerHTML = '<div class="workspace-placeholder">Drop blocks here or click a block on the left.</div>'; return; }
  drop.innerHTML = sequence.map((id, index) => {
    const block = blocks.find(item => item.id === id);
    return `<button class="code-block ${escapeHtml(block?.color || 'purple')}" data-remove-index="${index}">${escapeHtml(block?.label || id)} <span class="block-remove">×</span></button>`;
  }).join('');
  $$('[data-remove-index]', drop).forEach(button => button.addEventListener('click', () => { sequence.splice(Number(button.dataset.removeIndex), 1); updateBlockDrop(container, blocks, sequence); }));
}

async function connectSocket() {
  if (state.socket?.connected) return;
  if (state.socket) state.socket.disconnect();
  if (!supabaseClient || typeof window.io !== 'function') { showToast('Could not connect to the arena.'); return; }
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session?.access_token) return;
  state.session = session;
  const socket = window.io({ auth: { accessToken: session.access_token } });
  state.socket = socket;
  socket.on('connect_error', err => showToast(err.message || 'Could not connect to the arena.'));
  socket.on('fight:waiting', ({ lang }) => {
    $('#queue-note').textContent = `Searching for a ${lang.toUpperCase()} opponent…`;
    $('#find-opponent').disabled = true; $('#find-opponent').textContent = 'Finding an opponent…';
  });
  socket.on('fight:matched', payload => {
    state.fightMatch = payload; state.fightPuzzle = payload.puzzle; state.fightBlocks = [];
    $('#fight-lobby').classList.add('hidden'); $('#fight-match').classList.remove('hidden');
    renderFightMatch(payload, true);
  });
  socket.on('fight:point', payload => {
    state.fightMatch = { ...state.fightMatch, players: payload.players };
    updateFightScore(payload.players);
    const mine = payload.pointFor === state.user?.id;
    const status = $('#fight-status');
    if (status) status.textContent = mine ? 'Correct! You scored a point. Preparing the next challenge…' : 'Your opponent scored first. Moving to the next challenge…';
  });
  socket.on('fight:next', payload => { state.fightMatch = payload; state.fightPuzzle = payload.puzzle; state.fightBlocks = []; renderFightMatch(payload, false); });
  socket.on('fight:wrong', payload => showToast(payload.message || 'That answer is not correct yet.'));
  socket.on('fight:error', payload => { showToast(payload.message || 'A match error occurred.'); resetFightLobby(); });
  socket.on('fight:finished', async payload => {
    updateFightScore(payload.players);
    const won = payload.winnerId === state.user?.id;
    $('#fight-match').innerHTML = `<div class="fight-finished"><div class="trophy">${won ? '🏆' : '🤝'}</div><span class="mini-label">MATCH COMPLETE</span><h2>${won ? 'You won!' : 'Match complete.'}</h2><p>${won ? 'Great work! You earned 8 ELO.' : 'Good effort. Practice and come back for another match.'}</p><div class="match-players" id="final-scores"></div><button class="button button-primary" id="fight-again">Play again <span>→</span></button></div>`;
    $('#final-scores').innerHTML = payload.players.map(player => `<div class="match-player"><strong>${escapeHtml(player.username)}</strong><small>ELO ${player.rating}</small><span class="score">${player.score}</span></div>`).join('<div class="match-vs">VS</div>');
    await refreshMe(); await refreshLeaderboard();
    $('#fight-again').addEventListener('click', resetFightLobby);
  });
  socket.on('fight:left', resetFightLobby);
}
function updateFightScore(players = []) {
  const target = $('#fight-scoreboard');
  if (!target) return;
  target.innerHTML = players.map(player => `<div class="match-player"><strong>${escapeHtml(player.username)}</strong><small>ELO ${player.rating}</small><span class="score">${player.score}</span></div>`).join('<div class="match-vs">VS</div>');
}
function renderFightMatch(payload, initial) {
  const match = payload;
  const me = match.players?.find(player => player.id === state.user?.id);
  const opponent = match.players?.find(player => player.id !== state.user?.id);
  const puzzle = match.puzzle || state.fightPuzzle;
  $('#fight-match').innerHTML = `<div class="match-players" id="fight-scoreboard"><div class="match-player"><strong>${escapeHtml(me?.username || state.user.username)}</strong><small>ELO ${me?.rating ?? state.user.rating}</small><span class="score">${me?.score ?? 0}</span></div><div class="match-vs">VS</div><div class="match-player"><strong>${escapeHtml(opponent?.username || 'Opponent')}</strong><small>ELO ${opponent?.rating ?? '—'}</small><span class="score">${opponent?.score ?? 0}</span></div></div><div class="fight-challenge"><span class="mini-label">ROUND ${payload.round || 1} · ${state.fightLang.toUpperCase()}</span><h3>${escapeHtml(puzzle.title)}</h3><p>${escapeHtml(puzzle.description)}</p><div id="fight-workspace"></div><div class="fight-status" id="fight-status">${initial ? 'Start solving! The first correct answer earns one point.' : 'The next challenge is ready. Keep going!'}</div></div>`;
  state.fightPuzzle = puzzle;
  if (state.fightLang === 'block') renderBlockWorkspace(puzzle, true);
  else renderCodeWorkspace(puzzle, true);
}
async function submitFightAnswer() {
  if (!state.socket || !state.fightMatch || !state.fightPuzzle) return showToast('There is no active match.');
  let answer;
  let sourceCode = '';
  if (state.fightLang === 'block') answer = [...state.fightBlocks];
  else {
    const container = $('#fight-workspace');
    sourceCode = $('#code-input', container).value;
    const result = await runEditorCode(container);
    if (!result.ok) { showToast('Your program has an error. Fix it before submitting.'); return; }
    answer = result.output;
  }
  state.socket.emit('fight:submit', { matchId: state.fightMatch.matchId, puzzleId: state.fightPuzzle.id, roundToken: state.fightMatch.roundToken, sourceCode, answer });
  const status = $('#fight-status'); if (status) status.textContent = 'Answer submitted. Checking…';
}
function resetFightLobby() {
  state.fightMatch = null; state.fightPuzzle = null; state.fightBlocks = [];
  $('#fight-lobby').classList.remove('hidden'); $('#fight-match').classList.add('hidden');
  $('#find-opponent').disabled = false; $('#find-opponent').innerHTML = 'Find an opponent <span>→</span>';
  $('#queue-note').textContent = 'The match starts when another player joins the queue.';
}
async function refreshLeaderboard() {
  try {
    const { players } = await api('/api/leaderboard');
    $('#leaderboard-list').innerHTML = players.length ? players.map(player => `<div class="leaderboard-row"><span><b class="rank">${String(player.rank).padStart(2, '0')}</b> ${escapeHtml(player.username)}</span><b class="elo">${player.rating} ELO</b></div>`).join('') : '<p class="muted">No players on the leaderboard yet.</p>';
  } catch { $('#leaderboard-list').innerHTML = '<p class="muted">Could not load the leaderboard.</p>'; }
}
async function refreshMe() {
  const { user } = await api('/api/me');
  state.user = user; syncHeader();
}

// Coding coaches: focused, built-in explanations (no external AI service required).
function renderCoaches() {
  const grid = $('#coach-grid');
  if (!grid) return;
  grid.innerHTML = coaches.map((coach, index) => `<button class="coach-choice ${index === state.activeCoach ? 'active' : ''}" data-coach="${index}"><span class="coach-avatar">${escapeHtml(coach.initial)}</span><span><b>${escapeHtml(coach.name)}</b><small>${escapeHtml(coach.specialty)}</small></span></button>`).join('');
  const coach = coaches[state.activeCoach];
  $('#coach-avatar').textContent = coach.initial;
  $('#coach-name').textContent = coach.name;
  $('#coach-specialty').textContent = coach.specialty;
  $('#coach-welcome').textContent = `Hi! I'm ${coach.name}. Tell me which part of ${coach.specialty.toLowerCase()} you are working on.`;
}
$('#coach-grid')?.addEventListener('click', event => {
  const button = event.target.closest('[data-coach]');
  if (!button) return;
  state.activeCoach = Number(button.dataset.coach);
  renderCoaches();
});
$('#ask-coach')?.addEventListener('click', () => {
  const question = $('#coach-question').value.trim().toLowerCase();
  const coach = coaches[state.activeCoach];
  if (!question) { $('#coach-answer').textContent = 'Write a question first, and your coach will suggest a next step.'; return; }
  let answer;
  if (/loop|repeat|for |while/.test(question)) answer = 'A loop repeats a small group of instructions. Start with a clear stopping point: for a fixed number of repeats, use a for loop. Try printing the numbers 1, 2, and 3 before adding anything more.';
  else if (/variable|store|value/.test(question)) answer = 'A variable gives a value a name. Choose a name that describes the value, assign it with =, then print it to check what it contains. Example: score = 12; print(score).';
  else if (/if|else|condition|true|false/.test(question)) answer = 'A condition is a yes-or-no test. The if branch runs when the condition is true; else handles the other case. Test one boundary value below the limit and one at the limit.';
  else if (/function|return|def /.test(question)) answer = 'A function groups instructions under a name. Give it the information it needs as parameters, and use return when you want to send a result back. Test it with one simple input first.';
  else if (/error|bug|debug|wrong/.test(question)) answer = 'Read the first error line carefully. Check spelling, matching parentheses and quotation marks, indentation, and the line mentioned in the message. Then run the smallest part of the program that still shows the problem.';
  else if (/string|text|list|array|table/.test(question)) answer = 'First identify the data you have and the result you want. For text, check the exact characters; for a list or table, check the item positions and whether counting starts at zero or one.';
  else answer = `Let's break it down. ${coach.name} suggests writing down the input, the output you expect, and the smallest step between them. Try that step with one example, run it, and build from there.`;
  $('#coach-answer').textContent = answer;
});

async function loadDevConsole() {
  const panel = $('#dev-player-list');
  if (!panel || state.user?.role !== 'dev') return;
  panel.innerHTML = '<p class="muted">Loading player records…</p>';
  try {
    const { data, error } = await supabaseClient.functions.invoke('codecraft-moderation', { body: { action: 'list' } });
    if (error) throw error;
    if (data?.error) throw new Error(data.error);
    const users = data.users || [];
    $('#dev-console-note').textContent = data.canManageDev
      ? 'Owner controls: assign or remove DEV badges. All DEV users can ban and unban players.'
      : 'DEV controls: ban or unban players. Only the protected owner can assign or remove DEV badges.';
    panel.innerHTML = users.map(user => {
      const isSelf = user.id === state.user.id;
      const protectedOwner = Boolean(user.is_owner);
      const banned = Boolean(user.banned_at);
      const role = user.role === 'dev' ? '<span class="dev-badge">DEV</span>' : '<span class="player-role">PLAYER</span>';
      const flags = Number(user.cheat_flags || 0);
      const canAssign = Boolean(data.canManageDev) && !isSelf && !protectedOwner;
      const badgeAction = canAssign
        ? (user.role === 'dev' ? `<button class="button button-soft button-small" data-mod-action="remove_dev" data-username="${escapeHtml(user.username)}">Remove DEV</button>` : `<button class="button button-soft button-small" data-mod-action="grant_dev" data-username="${escapeHtml(user.username)}">Give DEV</button>`)
        : '';
      const banAction = !isSelf
        ? (banned ? `<button class="button button-outline button-small" data-mod-action="unban" data-username="${escapeHtml(user.username)}">Unban</button>` : `<button class="button button-danger button-small" data-mod-action="ban" data-username="${escapeHtml(user.username)}">Ban</button>`)
        : '<span class="muted">Your account</span>';
      return `<article class="moderation-row"><div class="moderation-player"><b>${escapeHtml(user.display_name || user.username)}</b><small>@${escapeHtml(user.username)} ${role}</small></div><div class="moderation-meta"><span class="flag-count ${flags ? 'flagged' : ''}">⚑ ${flags} flags</span><span class="${banned ? 'status-banned' : 'status-active'}">${banned ? 'BANNED' : 'ACTIVE'}</span></div><div class="moderation-actions">${badgeAction}${banAction}</div>${banned && user.ban_reason ? `<small class="moderation-reason">Reason: ${escapeHtml(user.ban_reason)}</small>` : ''}</article>`;
    }).join('') || '<p class="muted">No players found.</p>';
  } catch (error) {
    panel.innerHTML = `<p class="auth-message">${escapeHtml(error.message || 'Could not load DEV controls.')}</p>`;
  }
}
$('#refresh-dev-list')?.addEventListener('click', loadDevConsole);
$('#dev-player-list')?.addEventListener('click', async event => {
  const button = event.target.closest('[data-mod-action]');
  if (!button || button.disabled) return;
  const action = button.dataset.modAction;
  const username = button.dataset.username;
  let reason = '';
  if (action === 'ban') {
    reason = window.prompt(`Reason for banning @${username}:`, 'Rule violation');
    if (reason === null) return;
    reason = reason.trim();
    if (!reason) { showToast('Enter a reason before banning a player.'); return; }
  }
  const label = { grant_dev: 'Give DEV badge', remove_dev: 'Remove DEV badge', ban: 'Ban player', unban: 'Unban player' }[action];
  if (!window.confirm(`${label}: @${username}?`)) return;
  button.disabled = true;
  try {
    const { data, error } = await supabaseClient.functions.invoke('codecraft-moderation', { body: { action, username, reason } });
    if (error) throw error;
    if (data?.error) throw new Error(data.error);
    showToast(`${label} completed for @${username}.`);
    await loadDevConsole();
  } catch (error) {
    showToast(error.message || 'Moderation action failed.');
    button.disabled = false;
  }
});

const helpItems = $('#help-items') ? [...$('#help-items').querySelectorAll('.help-item')] : [];
function bindHelpSearch() {
  const input = $('#help-search');
  if (!input || input.dataset.bound) return;
  input.dataset.bound = 'true';
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    helpItems.forEach(item => {
      const show = !query || item.textContent.toLowerCase().includes(query);
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    $('#help-empty').classList.toggle('hidden', visible > 0);
  });
}

async function loadSettings() {
  try {
    const result = await api('/api/settings');
    state.settings = result.settings;
    $('#settings-display-name').value = result.displayName || state.user.username;
    $('#settings-language').value = result.settings.preferredLanguage || 'Python';
    $('#settings-sound').checked = result.settings.soundEffects !== false;
    $('#settings-compact').checked = Boolean(result.settings.compactLayout);
    $('#settings-tips').checked = result.settings.showTips !== false;
    document.body.classList.toggle('compact-layout', Boolean(result.settings.compactLayout));
  } catch (error) { $('#settings-message').textContent = error.message; }
}
$('#save-settings')?.addEventListener('click', async () => {
  const settings = {
    displayName: $('#settings-display-name').value.trim(),
    preferredLanguage: $('#settings-language').value,
    soundEffects: $('#settings-sound').checked,
    compactLayout: $('#settings-compact').checked,
    showTips: $('#settings-tips').checked
  };
  $('#settings-message').textContent = 'Saving…';
  try {
    const result = await api('/api/settings', { method: 'PATCH', body: JSON.stringify(settings) });
    state.user = result.user;
    syncHeader();
    document.body.classList.toggle('compact-layout', settings.compactLayout);
    $('#settings-message').textContent = 'Your preferences have been saved.';
    showToast('Settings saved.');
  } catch (error) { $('#settings-message').textContent = error.message; }
});

$('#random-challenge-button')?.addEventListener('click', () => loadRandomPractice(state.lang));

// Navigation and auth handlers.
$$('[data-nav]').forEach(button => button.addEventListener('click', () => setView(button.dataset.nav)));
$$('[data-action]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.action;
  if (action === 'start-learning') openAuth('login', () => setView('learn'));
  if (action === 'start-practice') openAuth('login', () => setView('play'));
  if (action === 'open-python' || action === 'open-lua' || action === 'open-block') gatedAction(() => { state.lang = action === 'open-python' ? 'python' : action === 'open-lua' ? 'lua' : 'block'; setView('play'); });
}));
// Primary home/auth buttons are handled by the delegated listener near the top of this file.
// Authentication is a dedicated full-screen page; it cannot be dismissed by tapping outside.
$$('[data-auth-mode]').forEach(button => button.addEventListener('click', () => { state.authMode = button.dataset.authMode; renderAuthMode(); $('#auth-message').textContent = ''; }));
let lastSignupEmail = '';
async function usernameSignIn(username, password) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/codecraft-username-login`, {
    method: 'POST',
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Username and password do not match.');
  const { error } = await supabaseClient.auth.setSession(data.session);
  if (error) throw error;
}

const rememberCheckbox = $('#remember-device');
if (rememberCheckbox) {
  try { rememberCheckbox.checked = localStorage.getItem('codecraft-remember-device') !== 'false'; } catch { rememberCheckbox.checked = true; }
  rememberCheckbox.addEventListener('change', () => {
    try { localStorage.setItem('codecraft-remember-device', rememberCheckbox.checked ? 'true' : 'false'); } catch {}
  });
}

$('#auth-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (!supabaseClient) { $('#auth-message').textContent = 'The account service could not load. Please refresh the page.'; return; }
  const register = state.authMode === 'register';
  const username = $('#auth-username').value.trim().normalize('NFC');
  const email = $('#auth-email').value.trim().toLowerCase();
  const password = $('#auth-password').value;
  const submit = $('#auth-submit');
  submit.disabled = true;
  submit.textContent = 'Please wait…';
  $('#auth-message').textContent = '';
  $('#resend-confirmation').classList.add('hidden');
  try {
    if (register) {
      if (!/^[\p{L}\p{N}_]+$/u.test(username) || [...username].length < 3 || [...username].length > 20) {
        throw new Error('Username must be 3–20 letters or numbers, with underscores allowed.');
      }
      if (password.length < 8 || password.length > 72) throw new Error('Password must be between 8 and 72 characters.');
      if (!email) throw new Error('Enter a valid email address.');
      lastSignupEmail = email;
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { username: username.toLowerCase(), display_name: username },
          emailRedirectTo: window.CODECRAFT_CONFIG?.emailRedirectUrl || `${window.location.origin}/`
        }
      });
      if (error) throw error;
      if (data.session) {
        state.session = data.session;
        await refreshMe();
        closeAuth();
        connectSocket();
        showToast('Account created. Welcome to Codecraft Arena!');
        if (state.afterAuth) { const action = state.afterAuth; state.afterAuth = null; action(); }
        else setView('dashboard');
      } else {
        $('#auth-message').textContent = 'Account created. Check your email and confirm your address before signing in.';
        $('#resend-confirmation').classList.remove('hidden');
      }
    } else {
      const login = $('#auth-login').value.trim();
      if (!login || !password) throw new Error('Enter your username or email and password.');
      if (login.includes('@')) {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email: login.toLowerCase(), password });
        if (error) throw error;
        state.session = data.session;
      } else {
        await usernameSignIn(login, password);
      }
      await refreshMe();
      if (!state.user) throw new Error('Your profile could not be loaded. Contact support.');
      closeAuth();
      connectSocket();
      showToast('Signed in successfully.');
      if (state.afterAuth) { const action = state.afterAuth; state.afterAuth = null; action(); }
      else setView('dashboard');
    }
  } catch (error) {
    $('#auth-message').textContent = error.message || 'Could not complete that request.';
  } finally {
    submit.disabled = false;
    renderAuthMode();
  }
});

$('#resend-confirmation').addEventListener('click', async () => {
  if (!lastSignupEmail) return;
  const { error } = await supabaseClient.auth.resend({ type: 'signup', email: lastSignupEmail, options: { emailRedirectTo: window.CODECRAFT_CONFIG?.emailRedirectUrl || `${window.location.origin}/` } });
  $('#auth-message').textContent = error ? error.message : 'A new confirmation email has been sent.';
});

$('#forgot-password').addEventListener('click', async () => {
  const email = $('#auth-login').value.trim().toLowerCase();
  if (!email.includes('@')) { $('#auth-message').textContent = 'Enter the email address on your account first.'; return; }
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.CODECRAFT_CONFIG?.emailRedirectUrl || `${window.location.origin}/` });
  $('#auth-message').textContent = error ? error.message : 'Password reset instructions have been sent to your email.';
});

$('#reset-password-form').addEventListener('submit', async event => {
  event.preventDefault();
  const password = $('#new-password').value;
  const confirm = $('#confirm-new-password').value;
  if (password.length < 8 || password.length > 72) { $('#reset-password-message').textContent = 'Password must be between 8 and 72 characters.'; return; }
  if (password !== confirm) { $('#reset-password-message').textContent = 'The passwords do not match.'; return; }
  const { error } = await supabaseClient.auth.updateUser({ password });
  $('#reset-password-message').textContent = error ? error.message : 'Your password has been updated. You can now sign in.';
  if (!error) setTimeout(() => $('#reset-password-panel').classList.add('hidden'), 1400);
});

$('#logout-button').addEventListener('click', async () => {
  try { if (state.socket) state.socket.disconnect(); await supabaseClient.auth.signOut(); } catch (error) { showToast(error.message); }
  state.user = null; state.session = null; state.socket = null; state.fightMatch = null; resetFightLobby(); syncHeader(); setView('home'); showToast('You have signed out.');
});
$('#mobile-menu').addEventListener('click', () => $('.main-nav').classList.toggle('open'));
$$('[data-lesson]').forEach(button => button.addEventListener('click', () => renderLesson(Number(button.dataset.lesson))));
$$('[data-lang]').forEach(button => button.addEventListener('click', () => loadPractice(button.dataset.lang)));
$$('[data-fight-lang]').forEach(button => button.addEventListener('click', () => {
  state.fightLang = button.dataset.fightLang;
  $$('[data-fight-lang]').forEach(item => item.classList.toggle('active', item === button));
}));
$('#find-opponent').addEventListener('click', async () => {
  const button = $('#find-opponent');
  const note = $('#queue-note');
  button.disabled = true;
  button.textContent = 'Connecting…';
  try {
    await connectSocket();
    const socket = state.socket;
    if (!socket) throw new Error('Could not create an arena connection.');
    const joinQueue = () => {
      if (state.socket !== socket) return;
      button.disabled = true;
      button.textContent = 'Finding an opponent…';
      note.textContent = `Searching for a ${state.fightLang.toUpperCase()} opponent…`;
      socket.emit('fight:join', { lang: state.fightLang });
    };
    if (socket.connected) joinQueue();
    else {
      button.textContent = 'Waiting for connection…';
      const timeout = setTimeout(() => {
        if (!socket.connected) {
          button.disabled = false;
          button.textContent = 'Find an opponent →';
          note.textContent = 'Could not connect. Check your connection and try again.';
        }
      }, 10000);
      socket.once('connect', () => { clearTimeout(timeout); joinQueue(); });
      socket.once('connect_error', error => {
        clearTimeout(timeout);
        button.disabled = false;
        button.textContent = 'Find an opponent →';
        note.textContent = error?.message || 'Could not connect. Please try again.';
      });
    }
  } catch (error) {
    button.disabled = false;
    button.textContent = 'Find an opponent →';
    note.textContent = error.message || 'Could not connect. Please try again.';
    showToast(note.textContent);
  }
});

async function init() {
  if (!supabaseClient) {
    $('#auth-message').textContent = 'Supabase client failed to load. Check the network connection and reload.';
    syncHeader();
    setView('home');
    return;
  }
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    state.session = session;
    if (session) {
      const { user } = await api('/api/me');
      state.user = user;
    }
  } catch (error) {
    console.error('Initial account check failed:', error);
    state.user = null;
    state.session = null;
  }
  syncHeader();
  if (state.user) { connectSocket(); setView('dashboard'); }
  else { setView('home'); }

  supabaseClient.auth.onAuthStateChange((event, session) => {
    state.session = session;
    if (event === 'TOKEN_REFRESHED' && state.socket) {
      state.socket.disconnect();
      state.socket = null;
      setTimeout(() => connectSocket(), 0);
    }
    if (event === 'PASSWORD_RECOVERY') $('#reset-password-panel').classList.remove('hidden');
    if (event === 'SIGNED_OUT') {
      state.user = null;
      state.socket?.disconnect();
      state.socket = null;
      syncHeader();
      if (state.view !== 'home') setView('home');
    }
  });
}
init();
