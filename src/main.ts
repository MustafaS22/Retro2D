import { Game } from './game';

const boot = document.getElementById('boot');
try {
  const g = new Game();
  boot?.remove();
  // handle for automated playtests
  (window as unknown as { __game: Game }).__game = g;
} catch (e) {
  console.error(e);
  if (boot) boot.textContent = 'THIS GAME NEEDS WEBGL 2. TRY A NEWER BROWSER OR TURN ON HARDWARE ACCELERATION.';
}
