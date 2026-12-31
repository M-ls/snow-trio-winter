const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');

const STATE_DIR = path.join(os.homedir(), '.snow-trio-winter-live');
const MODE_FILE = path.join(STATE_DIR, 'mode.txt');
const ASSETS_DIR = path.join(__dirname, 'assets');
const TARGET_SVG = path.join(ASSETS_DIR, 'chat-column.svg');
const IDLE_SVG = path.join(ASSETS_DIR, 'chat-column-idle.svg');
const THINKING_SVG = path.join(ASSETS_DIR, 'chat-column-thinking.svg');
const TMP_SVG = path.join(__dirname, '.chat-column.swap');
const EXPIRE_MS = 30 * 60 * 1000;

function ensureStateDir() {
  fs.mkdirSync(STATE_DIR, { recursive: true, mode: 0o700 });
}

function sessionFile(id) {
  const hash = crypto.createHash('sha256').update(String(id)).digest('hex');
  return path.join(STATE_DIR, hash);
}

function countActiveAndPrune(now) {
  let count = 0;
  for (const name of fs.readdirSync(STATE_DIR)) {
    if (!/^[a-f0-9]{64}$/.test(name)) continue;
    const p = path.join(STATE_DIR, name);
    try {
      const ts = Number(fs.readFileSync(p, 'utf8').trim());
      if (!Number.isFinite(ts) || now - ts > EXPIRE_MS) {
        fs.rmSync(p, { force: true });
      } else {
        count++;
      }
    } catch {
      try { fs.rmSync(p, { force: true }); } catch {}
    }
  }
  return count;
}

function readMode() {
  try {
    return fs.readFileSync(MODE_FILE, 'utf8').trim();
  } catch {
    return '';
  }
}

function applyMode(nextMode) {
  const current = readMode();
  if (current === nextMode) return;
  const src = nextMode === 'thinking' ? THINKING_SVG : IDLE_SVG;
  if (!fs.existsSync(src)) return;
  try {
    fs.copyFileSync(src, TMP_SVG);
    fs.renameSync(TMP_SVG, TARGET_SVG);
  } catch {
    try { fs.rmSync(TMP_SVG, { force: true }); } catch {}
    fs.copyFileSync(src, TARGET_SVG);
  }
  fs.writeFileSync(MODE_FILE, nextMode, { mode: 0o600 });
}

try {
  ensureStateDir();
  const action = process.argv[2];
  const now = Date.now();

  if (action === 'reset') {
    for (const name of fs.readdirSync(STATE_DIR)) {
      if (/^[a-f0-9]{64}$/.test(name)) {
        fs.rmSync(path.join(STATE_DIR, name), { force: true });
      }
    }
    applyMode('idle');
  } else {
    let raw = '';
    try { raw = fs.readFileSync(0, 'utf8'); } catch {}
    const payload = raw ? JSON.parse(raw) : {};
    const id = payload && payload.conversationId;
    const root = payload && payload.rootConversationId;

    if (id && (!root || root === id)) {
      const f = sessionFile(id);
      if (action === 'start') {
        if (!fs.existsSync(f)) {
          fs.writeFileSync(f, String(now), { mode: 0o600 });
        }
        if (countActiveAndPrune(now) > 0) {
          applyMode('thinking');
        }
      } else if (action === 'stop') {
        fs.rmSync(f, { force: true });
        const remaining = countActiveAndPrune(now);
        applyMode(remaining > 0 ? 'thinking' : 'idle');
      }
    }
  }
} catch {}

console.log('{}');
