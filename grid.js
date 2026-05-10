// grid.js — Grid utilities

const Grid = {
  isOutOfBounds(x, y) {
    return x < 0 || x >= Config.GRID_SIZE || y < 0 || y >= Config.GRID_SIZE;
  },

  randomCell() {
    return {
      x: Math.floor(Math.random() * Config.GRID_SIZE),
      y: Math.floor(Math.random() * Config.GRID_SIZE),
    };
  },
};
