export default class Targy {
  constructor(nev, x, y, pont = 10) {
    this.nev = nev;
    this.pozicio = {
      x: x,
      y: y
    };
    this.pont = pont;
  }
}