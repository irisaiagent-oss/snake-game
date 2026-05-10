// config.js — Game constants and settings

const Config = Object.freeze({
  GRID_SIZE: 20,       // number of cells per row/column
  CELL_SIZE: 25,       // pixels per cell
  INITIAL_SPEED: 150,  // ms per tick (lower = faster)
  MIN_SPEED: 50,       // fastest possible tick rate
  SPEED_STEP: 5,       // ms reduction per food eaten

  // Colors
  COLOR_BG: '#1a1a2e',
  COLOR_GRID: '#16213e',
  COLOR_SNAKE_HEAD: '#e94560',
  COLOR_SNAKE_BODY: '#0f3460',
  COLOR_SNAKE_TAIL: '#533483',
  COLOR_FOOD: '#e94560',
  COLOR_TEXT: '#eee',

  // Directions
  DIRECTIONS: Object.freeze({
    UP:    { x:  0, y: -1 },
    DOWN:  { x:  0, y:  1 },
    LEFT:  { x: -1, y:  0 },
    RIGHT: { x:  1, y:  0 },
  }),

  // localStorage key
  HIGH_SCORE_KEY: 'snake_high_score',
});
