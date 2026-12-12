export class AdventureScene extends Phaser.Scene {
  constructor() {
    super("AdventureScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#24243e");

    this.add
      .text(400, 220, "AVENTURA DE LOS TRES BIOMAS", {
        fontFamily: "Arial",
        fontSize: "32px",
        color: "#ffffff"
      })
      .setOrigin(0.5);

    this.add
      .text(400, 270, "Base del juego creada", {
        fontFamily: "Arial",
        fontSize: "18px",
        color: "#9fe7ff"
      })
      .setOrigin(0.5);
  }
}
