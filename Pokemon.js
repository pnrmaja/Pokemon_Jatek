export default class Pokemon {
  constructor(adat, szuloElem) {
    this.adat = adat;
    this.szuloElem = szuloElem;
    this.megjelenit();
  }

  megjelenit() {
    this.szuloElem.innerHTML = `
      <h2>${this.adat.name}</h2>
      <img src="${this.adat.sprites.front_default}" width="120">
    `;
  }
}