// player.js — the runner: position, jumping and gravity.

const Player = {
  x: 80,
  y: 0,
  w: 30,
  h: 40,
  vy: 0,
  gravity: 0.8,
  jumpStrength: 14,
  jumpsUsed: 0,
  atApex: false,
  apexFrames: 0,

  reset() {
    this.y = World.groundY - this.h;
    this.vy = 0;
    this.jumpsUsed = 0;
    this.atApex = false;
    this.apexFrames = 0;
  },

  onGround() {
    return this.y >= World.groundY - this.h;
  },

  // Called when the player taps or presses Space.
  jump() {
    if (this.onGround() && this.jumpsUsed === 0) {
      this.vy = -this.jumpStrength;
      this.jumpsUsed = 1;
      Sound.play("jump");
    } else if (this.atApex && this.jumpsUsed === 1) {
      this.vy = -this.jumpStrength;
      this.jumpsUsed = 2;
      this.atApex = false;
      this.apexFrames = 0;
      Sound.play("jump");
    }
  },

  update() {
    const previousVy = this.vy;
    this.vy += this.gravity;
    this.y += this.vy;

    if (this.jumpsUsed === 1 && previousVy < 0 && this.vy >= 0) {
      this.atApex = true;
      this.apexFrames = 8;
    } else if (this.atApex) {
      this.apexFrames -= 1;
      if (this.apexFrames <= 0) this.atApex = false;
    }

    if (this.onGround()) {
      this.y = World.groundY - this.h;
      this.vy = 0;
      this.jumpsUsed = 0;
      this.atApex = false;
      this.apexFrames = 0;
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
