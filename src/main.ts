import './style.css';
import { Game } from './game';

const host = document.getElementById('game')!;
const loading = document.getElementById('loading')!;

function boot(): void {
  let game: Game;
  try {
    game = new Game(host);
  } catch (e) {
    loading.textContent = 'WebGL2 is required to run this game.';
    console.error(e);
    return;
  }
  const resize = (): void => game.renderer.resize(window.innerWidth, window.innerHeight);
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));
  (window as unknown as { __game: Game }).__game = game;

  let last = performance.now();
  let slow = 0;
  let fastFrames = 0;
  let frames = 0;
  const loop = (now: number): void => {
    requestAnimationFrame(loop);
    const raw = (now - last) / 1000;
    last = now;
    // never let dt be 0 (first frame) or huge (tab was hidden)
    const dt = Math.min(Math.max(raw, 1 / 240), 1 / 20);
    // two sub-steps when the frame is long keeps the arcade physics stable
    const steps = dt > 0.022 ? 2 : 1;
    for (let i = 0; i < steps; i++) game.update(dt / steps);
    game.render();

    // adaptive resolution: drop the internal pixel grid if the device cannot keep up
    frames++;
    if (frames > 60) {
      if (raw > 0.026) slow++;
      else slow = Math.max(0, slow - 1);
      if (slow > 70 && game.renderer.targetShort > 150) {
        game.renderer.targetShort -= 30;
        slow = 0;
        resize();
      }
      fastFrames = raw < 0.02 ? fastFrames + 1 : 0;
    }
    void fastFrames;
  };
  requestAnimationFrame((t) => {
    last = t;
    loading.classList.add('off');
    requestAnimationFrame(loop);
  });
}

boot();
