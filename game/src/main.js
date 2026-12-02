// Sunny Patch v4 — main: boot the canvas, wire input, run the loop.
// No network, no storage, no cookies: the whole game is this page.
import { newGame } from './state.js';
import { render, W, H, layout } from './render.js';
import { handleClick, handleKey } from './input.js';
import { demoScene, freshGame } from './scenes.js';
import { stepParticles } from './actions.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

const params = new URLSearchParams(window.location.search);
const scene = params.get('scene');
let state = scene ? demoScene(scene) ?? freshGame() : freshGame();
state.ui = layout(state);

function restartGame() {
  state = freshGame();
  state.started = true;
  state.ui = layout(state);
}

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  state.mouse.x = ((e.clientX - r.left) / r.width) * W;
  state.mouse.y = ((e.clientY - r.top) / r.height) * H;
});

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * W;
  const y = ((e.clientY - r.top) / r.height) * H;
  handleClick(state, x, y, restartGame);
});

window.addEventListener('keydown', (e) => {
  if (e.key === ' ') e.preventDefault();
  handleKey(state, e.key, restartGame);
});

let last = performance.now();
let t = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;
  stepParticles(state, dt);
  render(ctx, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
