// site.js — Entry point for the website version

(function () {
  const canvas = document.getElementById('game-canvas');
  const game = new Game(canvas);
  const restartBtn = document.getElementById('restart-btn');
  const startBtn = document.getElementById('start-btn');

  // ─── Keyboard Input ───
  document.addEventListener('keydown', (e) => {
    const keyMap = {
      ArrowUp:    Config.DIRECTIONS.UP,
      ArrowDown:  Config.DIRECTIONS.DOWN,
      ArrowLeft:  Config.DIRECTIONS.LEFT,
      ArrowRight: Config.DIRECTIONS.RIGHT,
    };

    const direction = keyMap[e.key];
    if (direction) {
      e.preventDefault();
      game.handleInput(direction);
    }
  });

  // ─── Mobile Controls ───
  document.querySelectorAll('.mobile-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.dir;
      if (Config.DIRECTIONS[dir]) {
        game.handleInput(Config.DIRECTIONS[dir]);
      }
    });

    // Prevent double-tap zoom on iOS
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      const dir = btn.dataset.dir;
      if (Config.DIRECTIONS[dir]) {
        game.handleInput(Config.DIRECTIONS[dir]);
      }
    });
  });

  // ─── Buttons ───
  restartBtn.addEventListener('click', () => {
    game.init();
  });

  startBtn.addEventListener('click', () => {
    game.handleInput(Config.DIRECTIONS.RIGHT);
  });

  // ─── Initialize ───
  game.init();
})();
