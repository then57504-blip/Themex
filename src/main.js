import { AdventureScene } from "./game.js";

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  parent: "game",

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },

  scene: [AdventureScene]
};

new Phaser.Game(config);
