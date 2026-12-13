import { TouchControls } from "./touch-controls.js";

export class DesertScene extends Phaser.Scene {
  constructor() {
    super("DesertScene");
  }

  create() {
    const worldWidth = 6000;
    const worldHeight = 450;
    const groundY = 405;

    this.platforms = [];

    this.cameras.main.setBackgroundColor("#d69d57");

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    // Sol fijo
    const sunX = this.scale.width * 0.78;

    this.add.circle(sunX, 90, 55, 0xffd69a, 0.18)
      .setScrollFactor(0)
      .setDepth(10);

    this.add.circle(sunX, 90, 38, 0xffd178, 0.35)
      .setScrollFactor(0)
      .setDepth(11);

    this.add.circle(sunX, 90, 26, 0xfff0bd)
      .setScrollFactor(0)
      .setDepth(12);

    // Controles
    this.touchControls = new TouchControls(this);
    this.cursors = this.input.keyboard.createCursorKeys();

    this.space = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    this.escape = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ESC
    );

    // Zonas
    this.createSky(0, 1200);
    this.createDuneZone(0, 1200, "ENTRADA");

    this.createSky(1200, 1400);
    this.createDuneZone(1200, 1400, "DUNAS ABIERTAS");

    this.createSky(2600, 1200);
    this.createCanyonZone(2600, 1200);

    this.createSky(3800, 1400);
    this.createRuinsZone(3800, 1400);

    this.createSky(5200, 800);
    this.createFinalZone(5200, 800);

    // Suelo
    const ground = this.add.rectangle(
      worldWidth / 2,
      groundY,
      worldWidth,
      90,
      0x9d6436
    );

    this.physics.add.existing(ground, true);

    const groundTop = this.add.rectangle(
      worldWidth / 2,
      358,
      worldWidth,
      12,
      0xc98b4b
    );

    this.physics.add.existing(groundTop, true);

    // Plataformas
    this.createPlatform(820, 300, 220);
    this.createPlatform(1060, 235, 150);

    this.createPlatform(1450, 300, 180);
    this.createPlatform(1700, 230, 180);
    this.createPlatform(2050, 180, 140);

    this.createPlatform(2780, 300, 180);
    this.createPlatform(3000, 240, 150);
    this.createPlatform(3350, 180, 160);

    this.createPlatform(3950, 300, 180);
    this.createPlatform(4220, 250, 140);
    this.createPlatform(4580, 190, 180);

    this.createPlatform(5350, 290, 180);
    this.createPlatform(5570, 230, 150);

    // Personaje
    this.createHeroTextures();
    this.createHeroAnimations();

    this.player = this.physics.add.sprite(
      100,
      300,
      "hero_idle_0"
    );

    this.player.body.setCollideWorldBounds(true);
    this.player.body.setGravityY(900);
    this.player.body.setSize(34, 76);
    this.player.body.setOffset(15, 18);

    this.physics.add.collider(this.player, groundTop);
    this.physics.add.collider(this.player, this.platforms);

    // Cámara
    this.cameras.main.startFollow(
      this.player,
      true,
      0.08,
      0.08
    );

    this.cameras.main.setFollowOffset(-100, 0);

    // Título fijo
    this.add.text(20, 20, "DESIERTO", {
      fontSize: "24px",
      color: "#ffffff",
      backgroundColor: "#000000"
    })
      .setPadding(8)
      .setScrollFactor(0);
  }

  createSky(startX, zoneWidth) {
    const sky = this.add.graphics();

    sky.fillGradientStyle(
      0xf4b168,
      0xf4b168,
      0x746976,
      0x746976,
      1
    );

    sky.fillRect(startX, 0, zoneWidth, 358);

    const mountains = this.add.graphics();
    mountains.fillStyle(0x967157, 1);

    mountains.beginPath();
    mountains.moveTo(startX - 20, 330);
    mountains.lineTo(startX + zoneWidth * 0.25, 165);
    mountains.lineTo(startX + zoneWidth * 0.48, 330);
    mountains.closePath();
    mountains.fillPath();

    mountains.beginPath();
    mountains.moveTo(startX + zoneWidth * 0.35, 330);
    mountains.lineTo(startX + zoneWidth * 0.68, 185);
    mountains.lineTo(startX + zoneWidth + 20, 330);
    mountains.closePath();
    mountains.fillPath();
  }

  createDuneZone(startX, zoneWidth, title) {
    const dunes = this.add.graphics();

    dunes.fillStyle(0xb97849, 1);
    dunes.fillEllipse(startX + 180, 330, 390, 150);
    dunes.fillEllipse(startX + 500, 340, 430, 145);

    dunes.fillStyle(0xd09a61, 1);
    dunes.fillEllipse(startX + 380, 355, 520, 125);

    this.add.text(startX + 30, 310, title, {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createCanyonZone(startX, zoneWidth) {
    const canyon = this.add.graphics();

    canyon.fillStyle(0x7a4f3a, 1);
    canyon.fillRect(startX + 80, 230, 130, 128);
    canyon.fillRect(startX + 590, 190, 150, 168);

    canyon.fillStyle(0xbc7648, 1);
    canyon.beginPath();
    canyon.moveTo(startX, 358);
    canyon.lineTo(startX + 150, 230);
    canyon.lineTo(startX + 260, 358);
    canyon.closePath();
    canyon.fillPath();

    this.add.text(startX + 30, 310, "CAÑÓN", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createRuinsZone(startX, zoneWidth) {
    const ruins = this.add.graphics();

    ruins.fillStyle(0x76503c, 1);
    ruins.fillRect(startX + 100, 220, 70, 138);
    ruins.fillRect(startX + 170, 260, 120, 98);
    ruins.fillRect(startX + 520, 180, 90, 178);

    ruins.fillStyle(0xb17a55, 1);
    ruins.fillRect(startX + 110, 210, 50, 12);
    ruins.fillRect(startX + 530, 170, 70, 12);

    this.add.text(startX + 30, 310, "RUINAS", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createFinalZone(startX, zoneWidth) {
    const finalArea = this.add.graphics();

    finalArea.fillStyle(0xd4a366, 1);
    finalArea.fillEllipse(startX + 180, 330, 360, 150);

    finalArea.fillStyle(0x9b5738, 1);
    finalArea.fillTriangle(
      startX + 70,
      358,
      startX + 240,
      210,
      startX + 320,
      358
    );

    this.add.text(startX + 30, 310, "ZONA FINAL", {
      fontSize: "18px",
      color: "#ffffff",
      backgroundColor: "#000000"
    }).setPadding(6);
  }

  createPlatform(x, y, width) {
    const platform = this.add.rectangle(
      x,
      y,
      width,
      18,
      0xb56f3d
    );

    this.physics.add.existing(platform, true);

    this.add.rectangle(
      x,
      y - 9,
      width,
      5,
      0xe0ad68
    );

    this.platforms.push(platform);
  }

  createHeroTextures() {
    this.drawHeroFrame("hero_idle_0", 0);
    this.drawHeroFrame("hero_idle_1", 1);

    this.drawHeroFrame("hero_walk_0", 0);
    this.drawHeroFrame("hero_walk_1", 1);
    this.drawHeroFrame("hero_walk_2", 2);
    this.drawHeroFrame("hero_walk_3", 1);

    this.drawHeroFrame("hero_jump_0", 1);
    this.drawHeroFrame("hero_jump_1", 2);

    this.drawHeroFrame("hero_fall_0", 2);
    this.drawHeroFrame("hero_fall_1", 1);
  }

  drawHeroFrame(textureKey, pose) {
    if (this.textures.exists(textureKey)) {
      return;
    }

    const g = this.make.graphics({ x: 0, y: 0, add: false });

    const outline = 0x211c20;
    const jacket = 0x49332b;
    const jacketLight = 0x65483a;
    const pants = 0x302b2b;
    const skin = 0xf0d2bd;
    const hair = 0x111114;
    const white = 0xf2eee8;
    const green = 0x285a37;
    const red = 0xa92e32;

    const step = pose === 1 ? 3 : pose === 2 ? -3 : 0;

    // Pierna trasera
    g.fillStyle(outline);
    g.fillRoundedRect(16, 57 + step, 19, 30, 4);

    g.fillStyle(pants);
    g.fillRoundedRect(18, 59 + step, 15, 24, 3);
    g.fillRoundedRect(18, 83 + step, 15, 6, 2);

    // Calavera en la rodilla trasera
    g.fillStyle(0x111114);
    g.fillRoundedRect(19, 68 + step, 12, 11, 3);

    g.fillStyle(white);
    g.fillCircle(25, 72 + step, 3);
    g.fillRect(22, 75 + step, 7, 2);
    g.fillRect(23, 77 + step, 1, 2);
    g.fillRect(27, 77 + step, 1, 2);

    // Pierna frontal
    g.fillStyle(outline);
    g.fillRoundedRect(30, 57 - step, 20, 30, 4);

    g.fillStyle(pants);
    g.fillRoundedRect(33, 59 - step, 14, 24, 3);
    g.fillRoundedRect(34, 83 - step, 14, 6, 2);

    // Bandera roja en el muslo frontal
    g.fillStyle(outline);
    g.fillRoundedRect(34, 61 - step, 13, 9, 2);

    g.fillStyle(red);
    g.fillRect(36, 63 - step, 9, 5);

    g.fillStyle(white);
    g.fillRect(36, 65 - step, 9, 1);

    // Capucha
    g.fillStyle(outline);
    g.fillRoundedRect(12, 13, 31, 28, 10);

    g.fillStyle(0x171719);
    g.fillRoundedRect(15, 16, 25, 23, 8);

    // Cara
    g.fillStyle(outline);
    g.fillRoundedRect(28, 10, 29, 28, 10);

    g.fillStyle(skin);
    g.fillRoundedRect(31, 12, 23, 23, 8);
    g.fillTriangle(48, 23, 58, 27, 48, 30);

    // Ojo verde
    g.fillStyle(white);
    g.fillEllipse(47, 21, 8, 6);

    g.fillStyle(green);
    g.fillCircle(49, 21, 2.5);

    g.fillStyle(outline);
    g.fillCircle(50, 21, 1.2);

    g.fillStyle(white);
    g.fillCircle(49, 20, 0.8);

    // Pelo negro y puntas blancas
    g.fillStyle(outline);
    g.fillRoundedRect(25, 6, 30, 13, 6);

    g.fillStyle(hair);
    g.fillRoundedRect(28, 7, 25, 10, 5);

    g.fillStyle(hair);
    g.fillTriangle(30, 13, 23, 22, 33, 18);
    g.fillTriangle(39, 13, 35, 23, 44, 17);
    g.fillTriangle(48, 13, 48, 21, 54, 15);

    g.fillStyle(white);
    g.fillTriangle(24, 21, 29, 15, 27, 22);
    g.fillTriangle(36, 21, 40, 15, 39, 23);

    // Chaqueta
    g.fillStyle(outline);
    g.fillRoundedRect(16, 34, 35, 29, 5);

    g.fillStyle(jacket);
    g.fillRoundedRect(19, 36, 29, 24, 4);

    g.fillStyle(jacketLight);
    g.fillRect(21, 38, 4, 19);

    g.fillStyle(outline);
    g.fillRect(34, 38, 2, 19);

    // Bufanda
    g.fillStyle(0x873e36);
    g.fillRoundedRect(21, 32, 23, 7, 3);

    g.fillStyle(0xb45a48);
    g.fillRect(25, 33, 12, 2);

    // Brazo frontal
    g.fillStyle(outline);
    g.fillRoundedRect(39, 39, 14, 18, 4);

    g.fillStyle(jacket);
    g.fillRoundedRect(41, 41, 10, 13, 3);

    // Guante
    g.fillStyle(outline);
    g.fillRoundedRect(45, 50, 15, 10, 3);

    g.fillStyle(0x292528);
    g.fillRoundedRect(47, 52, 11, 6, 2);

    // Púas
    g.lineStyle(2, 0xd5c8b7, 1);
    g.lineBetween(49, 52, 47, 47);
    g.lineBetween(53, 52, 53, 46);
    g.lineBetween(57, 53, 60, 49);

    // Brillos
    g.fillStyle(0xb88f72);
    g.fillRect(18, 43, 2, 7);
    g.fillRect(43, 42, 2, 5);

    g.fillStyle(0x77747a);
    g.fillRect(33, 9, 5, 1);

    g.generateTexture(textureKey, 64, 96);
    g.destroy();
  }

  createHeroAnimations() {
    if (this.anims.exists("hero_idle")) {
      return;
    }

    this.anims.create({
      key: "hero_idle",
      frames: [
        { key: "hero_idle_0" },
        { key: "hero_idle_1" }
      ],
      frameRate: 3,
      repeat: -1
    });

    this.anims.create({
      key: "hero_walk",
      frames: [
        { key: "hero_walk_0" },
        { key: "hero_walk_1" },
        { key: "hero_walk_2" },
        { key: "hero_walk_3" }
      ],
      frameRate: 9,
      repeat: -1
    });

    this.anims.create({
      key: "hero_jump",
      frames: [
        { key: "hero_jump_0" },
        { key: "hero_jump_1" }
      ],
      frameRate: 6,
      repeat: 0
    });

    this.anims.create({
      key: "hero_fall",
      frames: [
        { key: "hero_fall_0" },
        { key: "hero_fall_1" }
      ],
      frameRate: 5,
      repeat: -1
    });
  }

  update() {
    let horizontalMovement = 0;

    if (
      this.cursors.left.isDown ||
      this.touchControls.moveLeft
    ) {
      horizontalMovement = -220;
      this.player.setFlipX(true);
    } else if (
      this.cursors.right.isDown ||
      this.touchControls.moveRight
    ) {
      horizontalMovement = 220;
      this.player.setFlipX(false);
    }

    this.player.body.setVelocityX(horizontalMovement);

    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.space) ||
      this.touchControls.consumeJump();

    const onGround =
      this.player.body.blocked.down ||
      this.player.body.touching.down;

    if (jumpPressed && onGround) {
      this.player.body.setVelocityY(-500);
    }

    if (!onGround) {
      if (this.player.body.velocity.y < 0) {
        this.player.anims.play("hero_jump", true);
      } else {
        this.player.anims.play("hero_fall", true);
      }
    } else if (horizontalMovement !== 0) {
      this.player.anims.play("hero_walk", true);
    } else {
      this.player.anims.play("hero_idle", true);
    }

    if (Phaser.Input.Keyboard.JustDown(this.escape)) {
      this.scene.start("MenuScene");
    }
  }
                              }
