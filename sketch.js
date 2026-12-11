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
  '#......#........#..g...#',
  '#.####.#.##..##.#.####.#',
  '#.####.#.#....#.#.####.#',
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
  waende.color = 'yellow';        // Füllfarbe der Wände
  waende.stroke = 'yellow';       // Randfarbe der Wände
  if (wandBild) waende.img = wandBild;
  new Tiles(mapPlan, 0, 0, 32, 32);
  spieler = new Sprite(32, 32, 24, 24);
  spieler.rotationLock = true;
  spieler.color = 'green';         // Füllfarbe des Spielers
  spieler.stroke = 'orange';        // Randfarbe des Spielers
  if (spielerBild) spieler.img = spielerBild;

  gegner = new Group();
  gegner.tile = 'g';
  gegner.w = 24;
  gegner.h = 24;
  gegner.color = 'red';
  gegner.rotationLock = true;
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
  // Wenn der Gegner an einer Wand steckt oder zufällig, neue Richtung wählen
  if (g.vel.mag() < 0.5 || random() < 0.01) {
    g.richtung = random(['left', 'right', 'up', 'down']);
  }
  let tempo = 2;
  if (g.richtung == 'left')  { g.vel.x = -tempo; g.vel.y = 0; }
  if (g.richtung == 'right') { g.vel.x = tempo;  g.vel.y = 0; }
  if (g.richtung == 'up')    { g.vel.y = -tempo; g.vel.x = 0; }
  if (g.richtung == 'down')  { g.vel.y = tempo;  g.vel.x = 0; }
}
// Spieler wird getroffen: zurück zum Start
if (spieler.colliding(gegner)) {
  spieler.x = 64;
  spieler.y = 64;
}
}
 