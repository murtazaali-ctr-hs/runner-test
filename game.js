// game.js — the main loop. Starts a run, updates every part each frame, ends the run on a hit.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
let state = "ready"; // "ready" | "running" | "over"

function start() {
  World.reset();
  Player.reset();
  Score.reset();
  state = "running";
}

function press() {
  if (state === "running") Player.jump();
  else start();
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    press();
  }
});
canvas.addEventListener("pointerdown", press);

function message(text) {
  ctx.fillStyle = World.colors.text;
  ctx.font = "bold 24px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, 120);
  ctx.textAlign = "left";
}

function frame() {
  if (state === "running") {
    World.update();
    Player.update();
    Score.update();
    if (World.obstacles.some((o) => Player.hits(o))) {
      state = "over";
      Sound.play("hit");
      Score.onGameOver();
    }
  }
  World.draw(ctx, canvas.width, canvas.height);
  Player.draw(ctx);
  Score.draw(ctx, canvas.width);
  if (state === "ready") message("Tap or press Space to start");
  if (state === "over") message("Game over. Tap or press Space to try again");
  requestAnimationFrame(frame);
}

World.reset();
Player.reset();
frame();
