// world.js — the ground, the obstacles, the speed and the colors.

const World = {
  groundY: 250,
  speed: 6,               // pixels per frame; stays the same the whole run
  obstacles: [],
  spawnTimer: 0,

  colors: {
    sky: "#cfe8f3",
    ground: "#6b5b45",
    obstacle: "#2f5d3a",
    player: "#e4572e",
    text: "#23201c",
  },

  reset() {
    this.obstacles = [];
    this.spawnTimer = 60;
  },

  update() {
    this.spawnTimer -= 1;
    if (this.spawnTimer <= 0) {
      const h = 30 + Math.random() * 30;
      this.obstacles.push({ x: 820, y: this.groundY - h, w: 22, h });
      this.spawnTimer = 70 + Math.random() * 60;
    }
    this.obstacles.forEach((o) => (o.x -= this.speed));
    this.obstacles = this.obstacles.filter((o) => o.x + o.w > 0);
  },

  draw(ctx, width, height) {
    ctx.fillStyle = this.colors.sky;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = this.colors.ground;
    ctx.fillRect(0, this.groundY, width, height - this.groundY);
    ctx.fillStyle = this.colors.obstacle;
    this.obstacles.forEach((o) => ctx.fillRect(o.x, o.y, o.w, o.h));
  },
};
