// food.js — Food spawning logic

class Food {
  constructor() {
    this.position = null;
  }

  spawn(snake) {
    let pos;
    let attempts = 0;
    do {
      pos = Grid.randomCell();
      attempts++;
    } while (snake.occupies(pos.x, pos.y) && attempts < 1000);
    this.position = pos;
  }

  isEatenBy(snake) {
    const head = snake.getHead();
    return this.position && head.x === this.position.x && head.y === this.position.y;
  }
}
