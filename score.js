// score.js — empty for now. The game calls these at the right moments,
// so a score feature can live entirely in this file.

const Score = {
  reset() {},           // a new run starts
  update() {},          // once per frame while running
  onGameOver() {},      // the player hit an obstacle
  draw(ctx, width) {},  // draw anything score-related on top of the game
};
