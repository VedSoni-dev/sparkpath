/**
 * Starter projects for Game Studio. Every one is a real, playable browser game in plain HTML, CSS and JavaScript.
 * Conventions the studio understands:
 *   const NAME = 4; // @tweak 1..10       -> a slider in the Tweak panel
 *   const COLOR = "#ff0066"; // @tweak color -> a colour picker
 *   await sparkpath.ai(prompt, { system, json }) -> asks the AI from inside the game (only in the studio)
 */
export type TemplateId = "blank" | "dodge" | "platformer" | "shooter" | "ai-npc" | "ai-trivia";
export type Files = Record<string, string>;
export type Template = { id: TemplateId; name: string; blurb: string; kidsOk: boolean; files: Files; ideas: string[] };

const html = (title: string) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <canvas id="game" width="800" height="450"></canvas>
    <script src="game.js"></script>
  </body>
</html>
`;

const css = `html, body {
  margin: 0;
  height: 100%;
  background: #0f1720;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
}
canvas {
  max-width: 100%;
  max-height: 100%;
  background: #16222e;
  border-radius: 8px;
  image-rendering: pixelated;
}
`;

const BLANK = `// A blank game: a game loop, keyboard input and one square you can move.
// Every game runs the same loop about 60 times a second: read input, update the world, draw it.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const PLAYER_SPEED = 4; // @tweak 1..12
const COLOR = "#ffcc33"; // @tweak color

const keys = {};
addEventListener("keydown", (e) => (keys[e.key] = true));
addEventListener("keyup", (e) => (keys[e.key] = false));

const player = { x: 380, y: 200, size: 40 };

function update() {
  if (keys.ArrowLeft || keys.a) player.x -= PLAYER_SPEED;
  if (keys.ArrowRight || keys.d) player.x += PLAYER_SPEED;
  if (keys.ArrowUp || keys.w) player.y -= PLAYER_SPEED;
  if (keys.ArrowDown || keys.s) player.y += PLAYER_SPEED;
  // Keep the player on screen.
  player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.size, player.y));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = COLOR;
  ctx.fillRect(player.x, player.y, player.size, player.size);
  ctx.fillStyle = "#9fb3c8";
  ctx.font = "16px system-ui";
  ctx.fillText("Arrow keys or WASD to move. Click the game first.", 16, 28);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();
`;

const DODGE = `// DODGE: blocks fall from the sky. Move left and right to survive. The longer you last, the faster it gets.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Change these, or drag the sliders in the Tweak panel.
const PLAYER_SPEED = 6; // @tweak 2..14
const STARTING_FALL_SPEED = 3; // @tweak 1..10
const TIME_BETWEEN_BLOCKS = 40; // @tweak 10..90
const PLAYER_COLOR = "#4fd1c5"; // @tweak color
const BLOCK_COLOR = "#f56565"; // @tweak color

const keys = {};
addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (state === "over" && (e.key === " " || e.key === "Enter")) reset();
});
addEventListener("keyup", (e) => (keys[e.key] = false));
canvas.addEventListener("pointerdown", () => state === "over" && reset());

let player, blocks, frame, score, best = 0, state;

function reset() {
  player = { x: 380, y: 400, w: 40, h: 20 };
  blocks = [];
  frame = 0;
  score = 0;
  state = "play";
}

// Two rectangles overlap when they overlap on BOTH the x axis and the y axis.
function hits(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function update() {
  if (state !== "play") return;
  frame++;
  score = Math.floor(frame / 6);
  if (keys.ArrowLeft || keys.a) player.x -= PLAYER_SPEED;
  if (keys.ArrowRight || keys.d) player.x += PLAYER_SPEED;
  player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));

  // Spawn faster as the game goes on.
  const every = Math.max(8, TIME_BETWEEN_BLOCKS - Math.floor(frame / 300));
  if (frame % every === 0) {
    const w = 20 + Math.random() * 50;
    blocks.push({ x: Math.random() * (canvas.width - w), y: -30, w, h: 20, vy: STARTING_FALL_SPEED + frame / 900 + Math.random() });
  }
  for (const b of blocks) b.y += b.vy;
  blocks = blocks.filter((b) => b.y < canvas.height);

  if (blocks.some((b) => hits(player, b))) {
    state = "over";
    best = Math.max(best, score);
    console.log("Game over. Score:", score);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = BLOCK_COLOR;
  for (const b of blocks) ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.fillStyle = PLAYER_COLOR;
  ctx.fillRect(player.x, player.y, player.w, player.h);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 20px system-ui";
  ctx.fillText("Score " + score + "   Best " + best, 16, 32);
  if (state === "over") {
    ctx.textAlign = "center";
    ctx.font = "bold 44px system-ui";
    ctx.fillText("Game over", canvas.width / 2, 200);
    ctx.font = "20px system-ui";
    ctx.fillText("Press Space or click to play again", canvas.width / 2, 240);
    ctx.textAlign = "left";
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
reset();
loop();
`;

const PLATFORMER = `// PLATFORMER: run, jump, grab every coin, reach the flag.
// The level is just text. Each character is one tile: # ground, = platform, o coin, F flag, P player start.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const GRAVITY = 0.6; // @tweak 0.2..1.5
const JUMP_STRENGTH = 12; // @tweak 6..20
const PLAYER_SPEED = 4; // @tweak 2..9
const TILE = 32;
const SKY = "#16222e"; // @tweak color
const PLAYER_COLOR = "#f6ad55"; // @tweak color

const LEVEL = [
  "                                                  ",
  "                                                  ",
  "                                          o   F   ",
  "                              o o      =======    ",
  "                   o        =====                 ",
  "            o    =====                            ",
  "    o     ====                       o            ",
  "  ====                   o o      ====            ",
  "               ==      =======                    ",
  " P                                                ",
  "######   #########  ######   ######   ############",
  "######   #########  ######   ######   ############",
  "######   #########  ######   ######   ############",
  "######   #########  ######   ######   ############",
];

const keys = {};
addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (e.key === " " || e.key.startsWith("Arrow")) e.preventDefault();
});
addEventListener("keyup", (e) => (keys[e.key] = false));

let solids, coins, flag, player, camX, collected, state;

function load() {
  solids = []; coins = []; collected = 0; camX = 0; state = "play";
  LEVEL.forEach((row, ty) => [...row].forEach((ch, tx) => {
    const x = tx * TILE, y = ty * TILE;
    if (ch === "#" || ch === "=") solids.push({ x, y, w: TILE, h: ch === "=" ? 12 : TILE });
    if (ch === "o") coins.push({ x: x + 10, y: y + 10, w: 12, h: 12, got: false });
    if (ch === "F") flag = { x: x + 8, y: y - 32, w: 16, h: 64 };
    if (ch === "P") player = { x, y, w: 22, h: 30, vx: 0, vy: 0, onGround: false };
  }));
}

const hits = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// Move one axis at a time, so we know which side we bumped into.
function moveX(p) {
  p.x += p.vx;
  for (const s of solids) if (hits(p, s)) p.x = p.vx > 0 ? s.x - p.w : s.x + s.w;
}
function moveY(p) {
  p.y += p.vy;
  p.onGround = false;
  for (const s of solids) if (hits(p, s)) {
    if (p.vy > 0) { p.y = s.y - p.h; p.onGround = true; } else p.y = s.y + s.h;
    p.vy = 0;
  }
}

function update() {
  if (state !== "play") {
    if (keys.Enter || keys[" "]) load();
    return;
  }
  player.vx = (keys.ArrowRight || keys.d ? PLAYER_SPEED : 0) - (keys.ArrowLeft || keys.a ? PLAYER_SPEED : 0);
  if ((keys.ArrowUp || keys.w || keys[" "]) && player.onGround) player.vy = -JUMP_STRENGTH;
  player.vy = Math.min(player.vy + GRAVITY, 16);
  moveX(player);
  moveY(player);

  for (const c of coins) if (!c.got && hits(player, c)) { c.got = true; collected++; }
  if (player.y > LEVEL.length * TILE) state = "fell";
  if (hits(player, flag) && collected === coins.length) state = "won";

  // The camera follows the player, but never shows past the level edges.
  const worldW = LEVEL[0].length * TILE;
  camX = Math.max(0, Math.min(worldW - canvas.width, player.x - canvas.width / 3));
}

function draw() {
  ctx.fillStyle = SKY;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(-Math.round(camX), 0);
  ctx.fillStyle = "#4a5568";
  for (const s of solids) ctx.fillRect(s.x, s.y, s.w, s.h);
  ctx.fillStyle = "#f6e05e";
  for (const c of coins) if (!c.got) ctx.fillRect(c.x, c.y, c.w, c.h);
  ctx.fillStyle = collected === coins.length ? "#68d391" : "#718096";
  ctx.fillRect(flag.x, flag.y, 4, flag.h);
  ctx.fillRect(flag.x + 4, flag.y, flag.w, 14);
  ctx.fillStyle = PLAYER_COLOR;
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.restore();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 18px system-ui";
  ctx.fillText("Coins " + collected + " / " + coins.length, 16, 28);
  if (state !== "play") {
    ctx.textAlign = "center";
    ctx.font = "bold 40px system-ui";
    ctx.fillText(state === "won" ? "You win!" : "Oops, you fell", canvas.width / 2, 190);
    ctx.font = "18px system-ui";
    ctx.fillText("Press Enter to play again", canvas.width / 2, 226);
    ctx.textAlign = "left";
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
load();
loop();
`;

const SHOOTER = `// SPACE DEFENSE: move with the arrows, shoot with Space. Survive the waves.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const SHIP_SPEED = 5; // @tweak 2..10
const FIRE_DELAY = 12; // @tweak 3..30
const ENEMY_SPEED = 1.2; // @tweak 0.5..4
const LIVES = 3; // @tweak 1..9
const SHIP_COLOR = "#63b3ed"; // @tweak color

const keys = {};
addEventListener("keydown", (e) => {
  keys[e.key] = true;
  if (e.key === " " || e.key.startsWith("Arrow")) e.preventDefault();
  if (state === "over" && e.key === "Enter") reset();
});
addEventListener("keyup", (e) => (keys[e.key] = false));

let ship, bullets, enemies, particles, wave, score, lives, cooldown, state;

function reset() {
  ship = { x: 390, y: 400, w: 28, h: 24 };
  bullets = []; enemies = []; particles = [];
  wave = 0; score = 0; lives = LIVES; cooldown = 0; state = "play";
  nextWave();
}

function nextWave() {
  wave++;
  const rows = Math.min(2 + wave, 6);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < 8; c++)
      enemies.push({ x: 120 + c * 70, y: -40 - r * 45, w: 30, h: 22, phase: Math.random() * 6 });
}

const hits = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

function boom(x, y, color) {
  for (let i = 0; i < 14; i++)
    particles.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, life: 30, color });
}

function update() {
  for (const p of particles) { p.x += p.vx; p.y += p.vy; p.life--; }
  particles = particles.filter((p) => p.life > 0);
  if (state !== "play") return;

  if (keys.ArrowLeft || keys.a) ship.x -= SHIP_SPEED;
  if (keys.ArrowRight || keys.d) ship.x += SHIP_SPEED;
  ship.x = Math.max(0, Math.min(canvas.width - ship.w, ship.x));
  if (cooldown > 0) cooldown--;
  if (keys[" "] && cooldown === 0) {
    bullets.push({ x: ship.x + ship.w / 2 - 2, y: ship.y, w: 4, h: 12 });
    cooldown = FIRE_DELAY;
  }
  for (const b of bullets) b.y -= 9;
  bullets = bullets.filter((b) => b.y > -20);

  for (const e of enemies) {
    e.phase += 0.05;
    e.y += ENEMY_SPEED + wave * 0.15;
    e.x += Math.sin(e.phase) * 1.5;
  }
  for (const e of enemies)
    for (const b of bullets)
      if (!e.dead && !b.dead && hits(e, b)) {
        e.dead = b.dead = true;
        score += 10;
        boom(e.x + 15, e.y + 11, "#fc8181");
      }
  for (const e of enemies)
    if (!e.dead && (hits(e, ship) || e.y > canvas.height)) {
      e.dead = true;
      lives--;
      boom(ship.x + 14, ship.y + 12, SHIP_COLOR);
    }
  enemies = enemies.filter((e) => !e.dead);
  bullets = bullets.filter((b) => !b.dead);
  if (lives <= 0) state = "over";
  else if (!enemies.length) nextWave();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = SHIP_COLOR;
  ctx.beginPath();
  ctx.moveTo(ship.x + ship.w / 2, ship.y);
  ctx.lineTo(ship.x + ship.w, ship.y + ship.h);
  ctx.lineTo(ship.x, ship.y + ship.h);
  ctx.fill();
  ctx.fillStyle = "#faf089";
  for (const b of bullets) ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.fillStyle = "#fc8181";
  for (const e of enemies) ctx.fillRect(e.x, e.y, e.w, e.h);
  for (const p of particles) {
    ctx.globalAlpha = p.life / 30;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 18px system-ui";
  ctx.fillText("Score " + score + "   Wave " + wave + "   Lives " + lives, 16, 28);
  if (state === "over") {
    ctx.textAlign = "center";
    ctx.font = "bold 42px system-ui";
    ctx.fillText("Game over", canvas.width / 2, 200);
    ctx.font = "18px system-ui";
    ctx.fillText("Press Enter to try again", canvas.width / 2, 236);
    ctx.textAlign = "left";
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
reset();
loop();
`;

const NPC_HTML = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>The Gatekeeper</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div class="scene">
      <canvas id="game" width="800" height="300"></canvas>
      <div id="log" class="log"></div>
      <form id="say" class="say">
        <input id="input" maxlength="200" placeholder="Talk to the gatekeeper..." autocomplete="off" />
        <button>Say</button>
      </form>
    </div>
    <script src="game.js"></script>
  </body>
</html>
`;

const NPC_CSS = `html, body {
  margin: 0;
  min-height: 100%;
  background: #0f1720;
  color: #e2e8f0;
  font-family: system-ui, sans-serif;
}
.scene {
  max-width: 800px;
  margin: 12px auto;
  display: grid;
  gap: 8px;
}
canvas {
  width: 100%;
  background: #1a2a1f;
  border-radius: 8px;
}
.log {
  height: 140px;
  overflow-y: auto;
  background: #16222e;
  border-radius: 8px;
  padding: 10px 12px;
  line-height: 1.45;
}
.log p { margin: 0 0 6px; }
.log .you { color: #90cdf4; }
.log .npc { color: #fbd38d; }
.say { display: flex; gap: 8px; }
.say input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #2d3748;
  background: #0f1720;
  color: inherit;
  font: inherit;
}
.say button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #d69e2e;
  color: #1a202c;
  font-weight: 700;
  cursor: pointer;
}
`;

const NPC = `// THE GATEKEEPER: an AI character guards a gate. Convince her to let you through.
// The game asks the AI for JSON, checks it, and only then trusts it. That is the core skill of AI-powered games.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const log = document.getElementById("log");
const input = document.getElementById("input");

const MAX_TURNS = 6; // @tweak 2..12
const STRICTNESS = 7; // @tweak 1..10

// The character sheet. Changing this changes who the AI plays.
const CHARACTER = \`You are Brenna, a gatekeeper at the gate of a mountain town in a fantasy game.
You are tired, proud of your job, and secretly love riddles and good manners.
You only open the gate for a traveller who gives a good reason AND is polite.
Strictness is \${STRICTNESS} out of 10.
Stay in character. Never mention being an AI. Keep replies under 40 words. Keep everything friendly for all ages.\`;

const history = [];
let turns = 0;
let open = false;
let gateY = 0;

function say(who, text) {
  const p = document.createElement("p");
  p.className = who;
  p.textContent = (who === "you" ? "You: " : "Brenna: ") + text;
  log.append(p);
  log.scrollTop = log.scrollHeight;
}

// Ask the AI for a reply AND a decision, as JSON. Then check the JSON before using it.
async function askBrenna(message) {
  history.push("Traveller: " + message);
  const prompt = \`Conversation so far:\\n\${history.join("\\n")}\\n
Reply as Brenna. Then decide if the gate opens now.
Answer ONLY with JSON like {"reply": "...", "opens": false}\`;
  const raw = await sparkpath.ai(prompt, { system: CHARACTER, json: true });
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = { reply: "Hmm? Say that again, traveller.", opens: false };
  }
  // Never trust the shape: check every field.
  const reply = typeof data.reply === "string" ? data.reply.slice(0, 300) : "...";
  const opens = data.opens === true;
  history.push("Brenna: " + reply);
  return { reply, opens };
}

document.getElementById("say").addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || open || turns >= MAX_TURNS) return;
  input.value = "";
  say("you", text);
  turns++;
  input.disabled = true;
  try {
    const { reply, opens } = await askBrenna(text);
    say("npc", reply);
    if (opens) {
      open = true;
      say("npc", "(The gate creaks open. You win!)");
    } else if (turns >= MAX_TURNS) {
      say("npc", "(Brenna turns away. Out of turns. Reload to try again.)");
    }
  } catch (err) {
    say("npc", "(The AI did not answer: " + err.message + ")");
  }
  input.disabled = false;
  input.focus();
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#2f4f3a";
  ctx.fillRect(0, 230, canvas.width, 70);
  ctx.fillStyle = "#4a5568";
  ctx.fillRect(330, 60, 30, 170);
  ctx.fillRect(500, 60, 30, 170);
  if (open && gateY < 160) gateY += 2;
  ctx.fillStyle = "#744210";
  for (let i = 0; i < 6; i++) ctx.fillRect(366 + i * 23, 70 - gateY, 12, 160);
  ctx.fillStyle = "#fbd38d";
  ctx.fillRect(560, 170, 26, 60);
  ctx.beginPath();
  ctx.arc(573, 158, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#90cdf4";
  ctx.fillRect(200, 180, 22, 50);
  ctx.beginPath();
  ctx.arc(211, 168, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "16px system-ui";
  ctx.fillText("Turns left: " + (MAX_TURNS - turns), 16, 26);
  requestAnimationFrame(draw);
}

say("npc", "Halt. Nobody passes this gate without a reason. Who are you?");
draw();
`;

const TRIVIA = `// INFINITE TRIVIA: the AI writes the questions, the game checks them, you answer.
// Lesson inside: AI output is untrusted. Validate it, and keep a backup question bank for when it fails.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const TOPIC = "space"; // try "dinosaurs", "music", "world capitals"
const ROUNDS = 5; // @tweak 3..10
const ACCENT = "#9f7aea"; // @tweak color

// Backup questions, used if the AI is unavailable or returns something broken.
const BACKUP = [
  { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars", "Earth"], answer: 1 },
  { q: "What is the largest planet?", options: ["Saturn", "Neptune", "Jupiter", "Earth"], answer: 2 },
  { q: "What do we call a group of stars forming a pattern?", options: ["Galaxy", "Comet", "Nebula", "Constellation"], answer: 3 },
];

let question = null, round = 0, score = 0, picked = -1, status = "Loading...";

// A valid question has text, exactly 4 different options, and an answer index 0 to 3.
function valid(x) {
  return x && typeof x.q === "string" && Array.isArray(x.options) && x.options.length === 4 &&
    x.options.every((o) => typeof o === "string") && new Set(x.options).size === 4 &&
    Number.isInteger(x.answer) && x.answer >= 0 && x.answer < 4;
}

async function nextQuestion() {
  picked = -1;
  question = null;
  status = "The AI is writing question " + (round + 1) + "...";
  try {
    const raw = await sparkpath.ai(
      \`Write one multiple-choice trivia question about \${TOPIC} for teenagers. Make it different from these: \${asked.join(" | ")}.
Reply ONLY with JSON: {"q": "...", "options": ["a","b","c","d"], "answer": 0}\`,
      { json: true },
    );
    const data = JSON.parse(raw);
    if (!valid(data)) throw new Error("bad shape");
    question = data;
  } catch (err) {
    console.warn("AI question rejected, using backup:", err.message);
    question = BACKUP[round % BACKUP.length];
  }
  asked.push(question.q);
  status = "";
}
const asked = [];

canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * canvas.width;
  const y = ((e.clientY - r.top) / r.height) * canvas.height;
  if (round >= ROUNDS) { round = 0; score = 0; asked.length = 0; nextQuestion(); return; }
  if (!question) return;
  if (picked >= 0) { round++; if (round < ROUNDS) nextQuestion(); return; }
  question.options.forEach((_, i) => {
    const bx = 60 + (i % 2) * 350, by = 190 + Math.floor(i / 2) * 90;
    if (x > bx && x < bx + 330 && y > by && y < by + 70) {
      picked = i;
      if (i === question.answer) score++;
    }
  });
});

function wrap(text, x, y, max, lh) {
  let line = "";
  for (const word of text.split(" ")) {
    if (ctx.measureText(line + word).width > max) { ctx.fillText(line, x, y); line = ""; y += lh; }
    line += word + " ";
  }
  ctx.fillText(line, x, y);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 18px system-ui";
  ctx.fillText("Topic: " + TOPIC + "   Round " + Math.min(round + 1, ROUNDS) + "/" + ROUNDS + "   Score " + score, 24, 34);
  if (round >= ROUNDS) {
    ctx.textAlign = "center";
    ctx.font = "bold 40px system-ui";
    ctx.fillText("You scored " + score + " / " + ROUNDS, 400, 210);
    ctx.font = "18px system-ui";
    ctx.fillText("Click to play again", 400, 250);
    ctx.textAlign = "left";
  } else if (!question) {
    ctx.font = "20px system-ui";
    ctx.fillText(status, 24, 120);
  } else {
    ctx.font = "bold 22px system-ui";
    wrap(question.q, 24, 90, 750, 30);
    question.options.forEach((o, i) => {
      const bx = 60 + (i % 2) * 350, by = 190 + Math.floor(i / 2) * 90;
      ctx.fillStyle = picked < 0 ? "#2d3748" : i === question.answer ? "#2f855a" : i === picked ? "#c53030" : "#2d3748";
      ctx.fillRect(bx, by, 330, 70);
      ctx.strokeStyle = ACCENT;
      ctx.strokeRect(bx, by, 330, 70);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "18px system-ui";
      wrap(o, bx + 14, by + 30, 300, 22);
    });
    if (picked >= 0) {
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "16px system-ui";
      ctx.fillText("Click anywhere for the next question", 24, 430);
    }
  }
  requestAnimationFrame(draw);
}

nextQuestion();
draw();
`;

const TRIVIA_HTML = html("Infinite Trivia");

export const TEMPLATES: Template[] = [
  { id: "dodge", name: "Dodge", blurb: "Falling blocks, one player, rising speed. The best first game.", kidsOk: true, files: { "index.html": html("Dodge"), "style.css": css, "game.js": DODGE }, ideas: ["Add coins that give bonus points", "Make the player flash when the speed goes up", "Add a shield power-up that lasts 3 seconds"] },
  { id: "platformer", name: "Platformer", blurb: "Gravity, jumping, coins and a flag. The level is text you can edit.", kidsOk: true, files: { "index.html": html("Platformer"), "style.css": css, "game.js": PLATFORMER }, ideas: ["Add a second level after the flag", "Add an enemy that walks back and forth", "Add a double jump"] },
  { id: "shooter", name: "Space Defense", blurb: "Waves of enemies, bullets, particles and lives.", kidsOk: true, files: { "index.html": html("Space Defense"), "style.css": css, "game.js": SHOOTER }, ideas: ["Add a boss every 3 waves", "Add a power-up that fires three bullets", "Add a high score that survives a reload with localStorage"] },
  { id: "ai-npc", name: "The Gatekeeper (AI)", blurb: "An AI character you must talk past. Shows how games use AI safely.", kidsOk: true, files: { "index.html": NPC_HTML, "style.css": NPC_CSS, "game.js": NPC }, ideas: ["Give Brenna a secret password she can hint at", "Add a mood meter that changes with what you say", "Add a second character with a different personality"] },
  { id: "ai-trivia", name: "Infinite Trivia (AI)", blurb: "The AI writes the questions; the game checks them first.", kidsOk: true, files: { "index.html": TRIVIA_HTML, "style.css": css, "game.js": TRIVIA }, ideas: ["Let the player type their own topic", "Add a timer for each question", "Ask the AI for an explanation after each answer"] },
  { id: "blank", name: "Blank canvas", blurb: "A game loop, keyboard input and a square. Build anything.", kidsOk: true, files: { "index.html": html("My Game"), "style.css": css, "game.js": BLANK }, ideas: ["Make a snake game", "Make a breakout game with a ball and bricks", "Make a maze you walk through"] },
];

export const templateById = (id: string) => TEMPLATES.find((t) => t.id === id);
export const TEMPLATE_IDS = TEMPLATES.map((t) => t.id);
