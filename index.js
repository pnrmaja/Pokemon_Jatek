import Services from "./Services.js";
import Pokemon from "./Pokemon.js";
import JatekTer from "./JatekTer.js";

const VEGPONT = "https://pokeapi.co/api/v2/pokemon/12";
const service = new Services();


const articleElem = document.getElementById("pokemon");

const jatekTer = new JatekTer(10, 10);
jatekTer.init();

service.getData(VEGPONT, function (adat) {
  new Pokemon(adat, articleElem);
  jatekTer.jatekos.nev = adat.name;
  jatekTer.jatekos.kep = adat.sprites.front_default;

  jatekTer.jatekos.megjelenit();
});

window.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "w":
    case "ArrowUp":
      jatekTer.mozgatas(0, -1);
      break;

    case "s":
    case "ArrowDown":
      jatekTer.mozgatas(0, 1);
      break;

    case "a":
    case "ArrowLeft":
      jatekTer.mozgatas(-1, 0);
      break;

    case "d":
    case "ArrowRight":
      jatekTer.mozgatas(1, 0);
      break;
  }
});