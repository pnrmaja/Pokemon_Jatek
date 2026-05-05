# Egyszerű Pokémon alapú játék

## Projekt leírás

A projekt egy JavaScript alapú játék, amelyben a játékos egy pályán mozog, és tárgyakat gyűjt.
A megjelenítéshez és a játékos karakterhez a PokéAPI szolgáltat adatokat.

A program belépési pontja az `index.js`.

---

## Működés

1. A program az `index.js` fájlból indul
2. Létrejön egy `JatekTer` példány
3. A `JatekTer` létrehozza:

   * a játékost (`Jatekos`)
   * az információs objektumot (`Info`)
   * a tárgyakat (`Targy`)
4. A játékos mozog a pályán billentyűzet segítségével
5. Tárgy felvételekor nő a pontszám

---

## Osztályok

### Jatekos

**Adattagok:**

* `elet: int`
* `pont: int`
* `helyzet: {x:int, y:int}`
* `hatizsak: []`
* `kep: string`

**Metódusok:**

* `megjelenit()` – megjeleníti a játékost a HTML-ben
* `targyFelvesz(targy)` – tárgy hozzáadása és pontszám növelése
* `setHelyzet(dx, dy)` – pozíció módosítása
* `getNev()` – név lekérése
* `getPont()` – pontszám lekérése

---

### JatekTer

**Adattagok:**

* `meret: {szelesseg:int, magassag:int}`
* `targyak: []`

**Metódusok:**

* `init()` – játék inicializálása
* `mozgatas(dx, dy)` – játékos mozgatása és események kezelése

---

### Info

Információk (pl. státusz üzenetek) kezelésére szolgáló osztály.

---

### Targy

**Adattagok:**

* `pozicio: {x:int, y:int}`

---

## API használat

A játék a PokéAPI szolgáltatást használja:

https://pokeapi.co/

Lekért adatok:

* Pokémon neve
* Pokémon képe

---

## Irányítás

| Billentyű | Funkció |
| --------- | ------- |
| W / ↑     | Fel     |
| S / ↓     | Le      |
| A / ←     | Bal     |
| D / →     | Jobb    |

---

## Technológiák

* JavaScript (ES6 modulok)
* HTML
* Fetch API
* Külső API (PokéAPI)

---

## Fájlszerkezet

```
projekt/
├── index.html
├── index.js
├── JatekTer.js
├── Jatekos.js
├── Targy.js
├── Info.js
├── Services.js
```

---

## Megjegyzés

A projekt célja az objektumorientált programozás alapjainak gyakorlása:

* osztályok használata
* felelősségi körök elkülönítése
* eseménykezelés

---
## Fejlesztés során felmerült kérdések AIval

A projekt készítése során az alábbi fontosabb kérdések merültek fel:

* Mely adattagok kerüljenek a konstruktorba, és melyek az `init()` metódusba
* Hogyan lehet a játékos adatait megjeleníteni a HTML-ben
* Hogyan kell billentyűzet eseményeket kezelni (`keydown`)
* Hol érdemes kezelni az inputot (index.js vagy JatekTer)
* Hogyan lehet az API-ból lekért adatokat (név, kép) felhasználni
* Hogyan lehet az API-t összekapcsolni a játékos objektummal


## Készítette

Ponauer Maja
