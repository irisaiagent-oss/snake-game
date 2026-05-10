// snake.js — Snake logic

class Snake {
  constructor() {
    this.reset();
  }

  reset() {
    const mid = Math.floor(Config.GRID_SIZE / 2);
    this.segments = [
      { x: mid, y: mid },
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
    ];
    this.direction = Config.DIRECTIONS.RIGHT;
    this.nextDirection = Config.DIRECTIONS.RIGHT;
    this.growing = false;
  }

  setDirection(dir) {
    // Prevent 180° reversal
    if (dir.x + this.direction.x === 0 && dir.y + this.direction.y === 0) return;
    this.nextDirection = dir;
  }

  update() {
    this.direction = this.nextDirection;
    const head = this.getHead();
    const newHead = {
      x: head.x + this.direction.x,
      y: head.y + this.direction.y,
    };

    this.segments.unshift(newHead);

    if (this.growing) {
      this.growing = false;
    } else {
      this.segments.pop();
    }
  }

  getHead() {
    return this.segments[0];
  }

  grow() {
    this.growing = true;
  }

  isSelfColliding() {
    const head = this.getHead();
    for (let i = 1; i < this.segments.length; i++) {
      if (this.segments[i].x === head.x && this.segments[i].y === head.y) {
        return true;
      }
    }
    return false;
  }

  occupies(x, y) {
    return this.segments.some(s => s.x === x && s.y === y);
  }
}
