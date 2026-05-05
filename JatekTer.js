import Jatekos from "./Jatekos.js";
import Info from "./Info.js";
import Targy from "./Targy.js";
export default class JatekTer{
  constructor(szelesseg = 100, magassag = 100) {
    this.meret = {
      szelesseg: szelesseg,
      magassag: magassag
    };

    this.jatekos = null;
    this.info = null;
    this.targyak = [];
  }

  init() {
    this.jatekos = new Jatekos("Ismeretlen", "");

    this.info = new Info("Játék elindult");

    this.targyak.push(new Targy("Érme", 2, 2, 10));
    this.targyak.push(new Targy("Gyémánt", 5, 3, 20));
    this.targyak.push(new Targy("Pokélabda", 8, 4, 15));

    this.jatekos.megjelenit();
  }

  mozgatas(dx, dy) {
    const ujX = this.jatekos.helyzet.x + dx;
    const ujY = this.jatekos.helyzet.y + dy;

    if (
      ujX < 0 ||
      ujX >= this.meret.szelesseg ||
      ujY < 0 ||
      ujY >= this.meret.magassag
    ) {
      return;
    }

    this.jatekos.setHelyzet(dx, dy);

    this.targyEllenorzes();

    this.jatekos.megjelenit();
  }

  targyEllenorzes() {
    const index = this.targyak.findIndex((targy) =>
      targy.pozicio.x === this.jatekos.helyzet.x &&
      targy.pozicio.y === this.jatekos.helyzet.y
    );

    if (index !== -1) {
      const targy = this.targyak[index];

      this.jatekos.targyFelvesz(targy);

      this.targyak.splice(index, 1);
    }
  }

  handleInput(key) {
    switch (key) {
      case "w":
      case "ArrowUp":
        this.mozgatas(0, -1);
        break;

      case "s":
      case "ArrowDown":
        this.mozgatas(0, 1);
        break;

      case "a":
      case "ArrowLeft":
        this.mozgatas(-1, 0);
        break;

      case "d":
      case "ArrowRight":
        this.mozgatas(1, 0);
        break;
    }
  }
}