// game.js — Core game state and loop (site version)

class Game {
  constructor(canvas) {
    this.renderer = new Renderer(canvas);
    this.snake = new Snake();
    this.food = new Food();
    this.score = 0;
    this.speed = Config.INITIAL_SPEED;
    this.running = false;
    this.started = false;
    this.gameOver = false;
    this.lastTick = 0;
    this.animFrameId = null;

    this.scoreEl = document.getElementById('score');
    this.highScoreEl = document.getElementById('high-score');
    this.speedEl = document.getElementById('speed');
    this.finalScoreEl = document.getElementById('final-score');
    this.gameOverEl = document.getElementById('game-over');
    this.startScreenEl = document.getElementById('start-screen');

    this.highScore = parseInt(localStorage.getItem(Config.HIGH_SCORE_KEY)) || 0;
    this.highScoreEl.textContent = this.highScore;
    this.updateSpeedDisplay();
  }

  init() {
    this.snake.reset();
    this.food.spawn(this.snake);
    this.score = 0;
    this.speed = Config.INITIAL_SPEED;
    this.running = false;
    this.started = false;
    this.gameOver = false;
    this.lastTick = 0;
    this.scoreEl.textContent = 0;
    this.updateSpeedDisplay();

    this.startScreenEl.classList.remove('hidden');
    this.gameOverEl.classList.add('hidden');

    // Draw initial state
    this.renderer.clear();
    this.renderer.drawFood(this.food);
    this.renderer.drawSnake(this.snake);
  }

  start() {
    this.startScreenEl.classList.add('hidden');
    this.running = true;
    this.started = true;
    this.lastTick = performance.now();
    this.loop(this.lastTick);
  }

  loop(timestamp) {
    if (!this.running) return;

    if (timestamp - this.lastTick >= this.speed) {
      this.lastTick = timestamp;
      this.update();
    }

    this.renderer.clear();
    this.renderer.drawFood(this.food);
    this.renderer.drawSnake(this.snake);

    this.animFrameId = requestAnimationFrame((t) => this.loop(t));
  }

  update() {
    this.snake.update();

    const head = this.snake.getHead();

    // Wall collision
    if (Grid.isOutOfBounds(head.x, head.y)) {
      this.endGame();
      return;
    }

    // Self collision
    if (this.snake.isSelfColliding()) {
      this.endGame();
      return;
    }

    // Food collision
    if (this.food.isEatenBy(this.snake)) {
      this.snake.grow();
      this.score++;
      this.scoreEl.textContent = this.score;

      // Speed up
      this.speed = Math.max(Config.MIN_SPEED, this.speed - Config.SPEED_STEP);
      this.updateSpeedDisplay();

      this.food.spawn(this.snake);
    }
  }

  updateSpeedDisplay() {
    const multiplier = (Config.INITIAL_SPEED / this.speed).toFixed(1);
    this.speedEl.textContent = multiplier + 'x';
  }

  endGame() {
    this.running = false;
    this.started = false;
    this.gameOver = true;
    cancelAnimationFrame(this.animFrameId);

    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem(Config.HIGH_SCORE_KEY, this.highScore);
      this.highScoreEl.textContent = this.highScore;
    }

    this.finalScoreEl.textContent = this.score;
    this.gameOverEl.classList.remove('hidden');
  }

  handleInput(direction) {
    if (this.gameOver) return;
    if (!this.started) {
      this.snake.setDirection(direction);
      this.start();
      return;
    }
    this.snake.setDirection(direction);
  }
}
