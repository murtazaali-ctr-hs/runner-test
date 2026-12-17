// player.js — the runner: position, jumping and gravity.

const Player = {
  x: 80,
  y: 0,
  w: 30,
  h: 40,
  vy: 0,
  gravity: 0.8,
  jumpStrength: 14,

  reset() {
    this.y = World.groundY - this.h;
    this.vy = 0;
  },

  onGround() {
    return this.y >= World.groundY - this.h;
  },

  // Called when the player taps or presses Space. Only jumps from the ground.
  jump() {
    if (this.onGround()) {
      this.vy = -this.jumpStrength;
      Sound.play("jump");
    }
  },

  update() {
    this.vy += this.gravity;
    this.y += this.vy;
    if (this.onGround()) {
      this.y = World.groundY - this.h;
      this.vy = 0;
    }
  },

  hits(o) {
    return this.x < o.x + o.w && this.x + this.w > o.x && this.y < o.y + o.h && this.y + this.h > o.y;
  },

  draw(ctx) {
    ctx.fillStyle = World.colors.player;
    ctx.fillRect(this.x, this.y, this.w, this.h);
  },
};
