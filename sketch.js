let spieler;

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
 
  // Wand (#) -> feste Grenze / Wand, man kann nicht durchlaufen

  waende = new Group();

  waende.collider = 'static';

  waende.w = 32;

  waende.h = 32;

  waende.tile = '#';

  if (wandBild) waende.img = wandBild;
 
  // Map zeichnen

  new Tiles(mapPlan, 0, 0, 32, 32);
 
  // Spieler

  spieler = new Sprite(64, 64, 24, 24);

  spieler.rotationLock = true;

  if (spielerBild) spieler.img = spielerBild;

}
 
function draw() {

  background(0);
 
  spieler.vel.x = 0;

  spieler.vel.y = 0;
 
  let tempo = 4;
 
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
 


}
 