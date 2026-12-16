let spieler;
let gegner;
let waende;

 
// Map-Größe in Feldern (1 Feld = 32x32 Pixel wie auf der Zeichnung)
let mapPlan = [
  '########################',
  '#......................#',
  '#.####.###.##.###.####.#',
  '#.####.###.##.###.####.#',
  '#......................#',
  '#.####.#.######.#.####.#',
  '#.####.#.######.#.####.#',
  '#......#........#......#',
  '#.####.#.##..##.#.####.#',
  '#.####.#.#.g..#.#.####.#',
  '#.####.#.######.#.####.#',
  '#......................#',
  '#.####.###.##.###.####.#',
  '#.####.###.##.###.####.#',
  '#......................#',
  '########################'
];
 
// Eigene Bilder
let spielerBild;
let wandBild;
 
function preload() {
  // Lege deine PNG-Bilder in denselben Ordner und entferne die //:
  // spielerBild = loadImage('spieler.png');
  // wandBild = loadImage('wand.png');
}
 function setup() {
  new Canvas(800, 600);
  world.gravity.y = 0;
  noSmooth();

  waende = new Group();
  waende.collider = 'static';
  waende.w = 32;
  waende.h = 32;
  waende.tile = '#';
  waende.color = 'yellow';
  waende.stroke = 'yellow';
  if (wandBild) waende.img = wandBild;

  gegner = new Group();
  gegner.tile = 'g';
  gegner.w = 24;
  gegner.h = 24;
  gegner.color = 'red';
  gegner.rotationLock = true;

  new Tiles(mapPlan, 0, 0, 32, 32);

  spieler = new Sprite(32, 32, 24, 24);
  spieler.rotationLock = true;
  spieler.color = 'green';
  spieler.stroke = 'orange';
  if (spielerBild) spieler.img = spielerBild;
}
 
function draw() {
  background(0);
 
  spieler.vel.x = 0;
  spieler.vel.y = 0;
 
  let tempo = 2;
 
  if (kb.pressing('left') || kb.pressing('a')) spieler.vel.x = -tempo;
  if (kb.pressing('right') || kb.pressing('d')) spieler.vel.x = tempo;
  if (kb.pressing('up') || kb.pressing('w')) spieler.vel.y = -tempo;
  if (kb.pressing('down') || kb.pressing('s')) spieler.vel.y = tempo;
 
  // Feste Map-Grenzen berechnen (Breite & Höhe der Map in Pixeln)
  let mapBreite = mapPlan[0].length * 32;
  let mapHoehe = mapPlan.length * 32;
  let halbSpieler = spieler.w / 2;
 
  // Spieler innerhalb der Map-Grenzen halten
  if (spieler.x < halbSpieler) spieler.x = halbSpieler;
  if (spieler.x > mapBreite - halbSpieler) spieler.x = mapBreite - halbSpieler;
  if (spieler.y < halbSpieler) spieler.y = halbSpieler;
  if (spieler.y > mapHoehe - halbSpieler) spieler.y = mapHoehe - halbSpieler;
 
for (let g of gegner) {
  let pfad = findePfad(
    zuFeld(g.x), zuFeld(g.y),
    zuFeld(spieler.x), zuFeld(spieler.y)
  );

  // Verfolgen, wenn der Spieler in Reichweite ist
  if (pfad && pfad.length - 1 <= SICHTWEITE) {
    let ziel;
    if (pfad.length > 1) {
      // Mitte des nächsten Feldes auf dem Weg
      ziel = { x: pfad[1][0] * TILE, y: pfad[1][1] * TILE };
    } else {
      // Gleiches Feld: direkt auf den Spieler zu
      ziel = { x: spieler.x, y: spieler.y };
    }
    bewegeZu(g, ziel, GEGNER_TEMPO, pfad);
  } else {
    // Sonst: zufällig herumlaufen (wie vorher)
    if (g.vel.mag() < 0.5 || random() < 0.01) {
      g.richtung = random(['left', 'right', 'up', 'down']);
    }
    let t = 1.5;
    if (g.richtung == 'left')  { g.vel.x = -t; g.vel.y = 0; }
    if (g.richtung == 'right') { g.vel.x = t;  g.vel.y = 0; }
    if (g.richtung == 'up')    { g.vel.y = -t; g.vel.x = 0; }
    if (g.richtung == 'down')  { g.vel.y = t;  g.vel.x = 0; }
  }
}
// Spieler wird getroffen: zurück zum Start
if (spieler.colliding(gegner)) {
  spieler.x = 32;
  spieler.y = 32;
}
}
const TILE = 32;
const SICHTWEITE = 10;     // wie viele Felder weit der Gegner den Weg zum Spieler "sieht"
const GEGNER_TEMPO = 1.6;  // etwas langsamer als der Spieler (2), sonst ist er nicht zu entkommen

// Pixel -> Feldnummer
function zuFeld(p) {
  return Math.round(p / TILE);
}

function istFrei(c, r) {
  return r >= 0 && r < mapPlan.length &&
         c >= 0 && c < mapPlan[0].length &&
         mapPlan[r][c] !== '#';
}

// Breitensuche: gibt eine Liste von Feldern [[c,r], ...] von Start bis Ziel zurück
function findePfad(startC, startR, zielC, zielR) {
  let key = (c, r) => c + ',' + r;
  let queue = [[startC, startR]];
  let kommtVon = {};
  kommtVon[key(startC, startR)] = null;
  let richtungen = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (queue.length > 0) {
    let [c, r] = queue.shift();

    if (c === zielC && r === zielR) {
      let pfad = [];
      let aktuell = [c, r];
      while (aktuell) {
        pfad.unshift(aktuell);
        aktuell = kommtVon[key(aktuell[0], aktuell[1])];
      }
      return pfad;
    }

    for (let [dc, dr] of richtungen) {
      let nc = c + dc;
      let nr = r + dr;
      if (istFrei(nc, nr) && !(key(nc, nr) in kommtVon)) {
        kommtVon[key(nc, nr)] = [c, r];
        queue.push([nc, nr]);
      }
    }
  }
  return null; // kein Weg gefunden
}

// Bewegt den Gegner achsenweise (verhindert Ecken-Schneiden an Wänden)
function bewegeZu(g, ziel, tempo, pfad) {
  g.vel.x = 0;
  g.vel.y = 0;

  let cx = zuFeld(g.x) * TILE;
  let cy = zuFeld(g.y) * TILE;
  let horizontal = pfad.length > 1 && pfad[1][0] !== pfad[0][0];
  let vertikal   = pfad.length > 1 && pfad[1][1] !== pfad[0][1];

  if (horizontal) {
    // erst in die Mitte der Zeile, dann seitlich laufen
    if (Math.abs(g.y - cy) > 1) g.vel.y = Math.sign(cy - g.y) * tempo;
    else g.vel.x = Math.sign(ziel.x - g.x) * tempo;
  } else if (vertikal) {
    if (Math.abs(g.x - cx) > 1) g.vel.x = Math.sign(cx - g.x) * tempo;
    else g.vel.y = Math.sign(ziel.y - g.y) * tempo;
  } else {
    // gleiches Feld wie der Spieler: direkt hin
    g.vel.x = Math.sign(ziel.x - g.x) * tempo;
    g.vel.y = Math.sign(ziel.y - g.y) * tempo;
  }
}
 