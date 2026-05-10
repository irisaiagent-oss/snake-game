// renderer.js — Canvas drawing

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.canvas.width = Config.GRID_SIZE * Config.CELL_SIZE;
    this.canvas.height = Config.GRID_SIZE * Config.CELL_SIZE;
  }

  clear() {
    this.ctx.fillStyle = Config.COLOR_BG;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawGridLines();
  }

  drawGridLines() {
    this.ctx.strokeStyle = Config.COLOR_GRID;
    this.ctx.lineWidth = 0.5;
    for (let i = 0; i <= Config.GRID_SIZE; i++) {
      const pos = i * Config.CELL_SIZE;
      this.ctx.beginPath();
      this.ctx.moveTo(pos, 0);
      this.ctx.lineTo(pos, this.canvas.height);
      this.ctx.stroke();
      this.ctx.beginPath();
      this.ctx.moveTo(0, pos);
      this.ctx.lineTo(this.canvas.width, pos);
      this.ctx.stroke();
    }
  }

  drawSnake(snake) {
    const len = snake.segments.length;
    snake.segments.forEach((seg, i) => {
      const x = seg.x * Config.CELL_SIZE;
      const y = seg.y * Config.CELL_SIZE;
      const padding = 1;

      if (i === 0) {
        // Head
        this.ctx.fillStyle = Config.COLOR_SNAKE_HEAD;
        this.ctx.beginPath();
        this.ctx.roundRect(x + padding, y + padding, Config.CELL_SIZE - padding * 2, Config.CELL_SIZE - padding * 2, 6);
        this.ctx.fill();

        // Eyes
        this.drawEyes(seg, snake.direction);
      } else {
        // Body gradient from body color to tail color
        const t = i / (len - 1);
        this.ctx.fillStyle = lerpColor(Config.COLOR_SNAKE_BODY, Config.COLOR_SNAKE_TAIL, t);
        this.ctx.beginPath();
        this.ctx.roundRect(x + padding, y + padding, Config.CELL_SIZE - padding * 2, Config.CELL_SIZE - padding * 2, 4);
        this.ctx.fill();
      }
    });
  }

  drawEyes(head, direction) {
    const cx = head.x * Config.CELL_SIZE + Config.CELL_SIZE / 2;
    const cy = head.y * Config.CELL_SIZE + Config.CELL_SIZE / 2;
    const eyeOffset = 5;
    const eyeRadius = 2.5;

    let leftEye, rightEye;
    if (direction === Config.DIRECTIONS.RIGHT || direction === Config.DIRECTIONS.LEFT) {
      const ex = cx + direction.x * 4;
      leftEye  = { x: ex, y: cy - eyeOffset };
      rightEye = { x: ex, y: cy + eyeOffset };
    } else {
      const ey = cy + direction.y * 4;
      leftEye  = { x: cx - eyeOffset, y: ey };
      rightEye = { x: cx + eyeOffset, y: ey };
    }

    this.ctx.fillStyle = '#fff';
    this.ctx.beginPath();
    this.ctx.arc(leftEye.x, leftEye.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.beginPath();
    this.ctx.arc(rightEye.x, rightEye.y, eyeRadius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawFood(food) {
    if (!food.position) return;
    const x = food.position.x * Config.CELL_SIZE + Config.CELL_SIZE / 2;
    const y = food.position.y * Config.CELL_SIZE + Config.CELL_SIZE / 2;
    const radius = Config.CELL_SIZE / 2 - 2;

    // Glow
    this.ctx.shadowColor = Config.COLOR_FOOD;
    this.ctx.shadowBlur = 12;

    this.ctx.fillStyle = Config.COLOR_FOOD;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.shadowBlur = 0;
  }
}

// Helper: interpolate between two hex colors
function lerpColor(a, b, t) {
  const ah = parseInt(a.slice(1), 16);
  const bh = parseInt(b.slice(1), 16);
  const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff;
  const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff;
  const rr = Math.round(ar + (br - ar) * t);
  const rg = Math.round(ag + (bg - ag) * t);
  const rb = Math.round(ab + (bb - ab) * t);
  return `rgb(${rr},${rg},${rb})`;
}
