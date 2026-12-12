import { TouchControls } from "./touch-controls.js";

export class DesertScene extends Phaser.Scene {
  constructor() {
    super("DesertScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#d69d57");

    const ground = this.add.rectangle(400, 405, 800, 90);
    this.physics.add.existing(ground, true);

    this.player = this.add.rectangle(100, 300, 40, 60, 0x4ea7d8);
    this.physics.add.existing(this.player);

    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);

    this.physics.add.collider(this.player, ground);

    this.cursors = this.input.keyboard.createCursorKeys();

    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    this.touchControls = new TouchControls(this);

    this.add.text(20, 20, "DESIERTO", {
      fontSize: "24px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(8);

    this.add.text(780, 20, "ESC: volver", {
      fontSize: "16px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setOrigin(1, 0).setPadding(6);
  }

  update() {
    let horizontalMovement = 0;

    if (
      this.cursors.left.isDown ||
      this.touchControls.moveLeft
    ) {
      horizontalMovement = -220;
    } else if (
      this.cursors.right.isDown ||
      this.touchControls.moveRight
    ) {
      horizontalMovement = 220;
    }

    this.player.body.setVelocityX(horizontalMovement);

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.space) ||
      this.touchControls.consumeJump();

    if (
      jumpPressed &&
      this.player.body.blocked.down
    ) {
      this.player.body.setVelocityY(-500);
    }

    if (Phaser.Input.Keyboard.JustDown(this.escape)) {
      this.scene.start("MenuScene");
    }
  }
}
