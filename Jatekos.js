export default class Jatekos{
    constructor(nev, kep ) {
    this.nev = nev;
    this.elet = 100;
    this.pont = 0;
    this.helyzet = {
      x: 0,
      y: 0
    };
    this.hatizsak = [];
    this.kep = kep;
  }


megjelenit() {
  const container = document.getElementById("jatekos");

  container.innerHTML = `
  
    <img src="${this.kep}" width="100">
  `;
}

  targyFelvesz(targy) {
    this.hatizsak.push(targy);
    this.pont += targy.pont;

    console.log(`${this.nev} felvette ezt: ${targy.nev}`);
    console.log(`Új pontszám: ${this.pont}`);
  }

  setHelyzet(dx, dy) {
    this.helyzet.x += dx;
    this.helyzet.y += dy;
  }

  getNev() {
    return this.nev;
  }

  getPont() {
    return this.pont;
  }
}
