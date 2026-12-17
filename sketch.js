// =====================================================================
//  KONSTANTEN
// =====================================================================
 
const TILE = 32;            // Größe eines Feldes in Pixeln
const SPIELER_TEMPO = 2;    // Geschwindigkeit des Spielers
const SICHTWEITE = 10;      // so viele Felder weit "sieht" ein Gegner den Spieler
 
// Geschwindigkeit pro Gegnertyp
const TEMPO = { jaeger: 1.6, lauerer: 1.5, zufaller: 1.3, feigling: 1.5 };
 
// Wartezeit pro Gegnertyp (in Frames)
const VERZOEGERUNG = { jaeger: 0, lauerer: 120, zufaller: 240, feigling: 360 };
 
// Die vier Laufrichtungen als [Spalte, Zeile]-Schritte
const RICHTUNGEN = [[1, 0], [-1, 0], [0, 1], [0, -1]];
<<<<<<< HEAD
 
// Schlüssel (früher Superorbs): Felder [Spalte, Zeile], an denen die 4 Schlüssel liegen
=======

// Schlüssel (früher Superorbs): Felder [Spalte, Zeile], an denen die 4 Schlüssel liegen
>>>>>>> origin/main
const ORB_FELDER = [[4, 4], [19, 4], [4, 11], [19, 11]];
<<<<<<< HEAD
 
// Ausgang: Feld, auf dem das Spiel endet (öffnet sich nach allen 4 Schlüsseln)
=======

// Ausgang: Feld, auf dem das Spiel endet (öffnet sich nach allen 4 Schlüsseln)
>>>>>>> origin/main
const AUSGANG = { c: 1, r: 7 };
 
// Die vier Ecken als [Spalte, Zeile]
const ECKEN = [[1, 1], [22, 1], [1, 14], [22, 14]];
 
// Felder Abstand zwischen den Gegnern in der Reihe (Kommunismusmodus)
const ABSTAND = 1;
 
// So lange (in Frames) wird der Warp-Hinweis angezeigt (180 = 3 Sekunden)
const HINWEIS_DAUER = 180;
<<<<<<< HEAD
 
// Animation: so viele Frames bleibt ein Animationsbild stehen (kleiner = schneller)
const ANI_TAKT_SPIELER = 5;
const ANI_TAKT_MUMIE = 8;
 
// Drehung des Spielers: Die Oberseite des Bildes (roter Punkt) zeigt in Laufrichtung.
// SPIELER_DREHTEMPO: 1 = sofort drehen, kleiner = weicher eindrehen (z. B. 0.3)
// SPIELER_BLICK_OFFSET: falls "vorne" im Bild woanders liegt (in Grad, z. B. 90, 180, -90)
const SPIELER_DREHTEMPO = 0.3;
const SPIELER_BLICK_OFFSET = 0;
 
// Drehung der Mumien: Im Bild schauen sie nach unten (rote Augen), deshalb Offset -180.
// MUMIE_DREHTEMPO: 1 = sofort drehen, kleiner = weicher eindrehen
const MUMIE_DREHTEMPO = 0.3;
const MUMIE_BLICK_OFFSET = -180;
 
=======

// Animation: so viele Frames bleibt ein Animationsbild stehen (kleiner = schneller)
const ANI_TAKT_SPIELER = 5;
const ANI_TAKT_MUMIE = 8;

// Drehung des Spielers: Die Oberseite des Bildes (roter Punkt) zeigt in Laufrichtung.
// SPIELER_DREHTEMPO: 1 = sofort drehen, kleiner = weicher eindrehen (z. B. 0.3)
// SPIELER_BLICK_OFFSET: falls "vorne" im Bild woanders liegt (in Grad, z. B. 90, 180, -90)
const SPIELER_DREHTEMPO = 0.3;
const SPIELER_BLICK_OFFSET = 0;

>>>>>>> origin/main
// =====================================================================
//  GLOBALE VARIABLEN
// =====================================================================
 
let spieler;
let gegner;
let waende;
let spielerDX = 0;
let spielerDY = 0;
<<<<<<< HEAD
let spielerWinkel = 90;   // aktuelle Blickrichtung in Grad (0 = oben, 90 = rechts, 180 = unten, -90 = links)
 
=======
let spielerWinkel = 90;   // aktuelle Blickrichtung in Grad (0 = oben, 90 = rechts, 180 = unten, -90 = links)

>>>>>>> origin/main
// Timer: Startzeit in ms und bisher gebrauchte Zeit
let startMs = 0;
let spielZeit = 0;
 
// Punkte: alle noch nicht eingesammelten Punkte als {c, r}; tode zählt die Treffer
let punkte = [];
let tode = 0;
<<<<<<< HEAD
 
// Felder, auf denen der Spieler gestorben ist (dort liegt ein Schädel im Sand)
let schaedel = [];
 
=======

// Felder, auf denen der Spieler gestorben ist (dort liegt ein Schädel im Sand)
let schaedel = [];

>>>>>>> origin/main
// Frame, bis zu dem der Spieler nach einem Respawn nicht getroffen werden kann
let schutzBis = 0;
 
// Frame, bis zu dem der Hinweis "Gegner können warpen" angezeigt wird
let hinweisBis = 0;
<<<<<<< HEAD
 
// Schlüssel: noch nicht eingesammelte Schlüssel als {c, r}, das Secretorb (oder null),
=======

// Schlüssel: noch nicht eingesammelte Schlüssel als {c, r}, das Secretorb (oder null),
>>>>>>> origin/main
// ob das Secretorb schon geholt wurde, und ob das Spiel zu Ende ist
let orbs = [];
let phase2 = false;     // false = erst alle Punkte sammeln, true = Schlüssel, Ausgang und Warps aktiv
let secretOrb = null;
let secretGeholt = false;
let ende = false;
 
// Spur: die zuletzt betretenen Felder des Spielers (neuestes zuletzt).
// Nach dem Secretorb laufen die Gegner in einer Reihe auf dieser Spur hinter dir her
let spur = [];
<<<<<<< HEAD
 
// Grafiken
let spielerAblauf = [];   // Laufanimation des Spielers (Bilder, mit Wiederholungen)
let mumieAblauf = [];     // Laufanimation der Mumien
let mauerBilder = [];     // mauer_1 ... mauer_4
let sandBilder = [];      // sand1, sand2, sand_3
let schaedelBild;
let schluesselBild;
let bodenPlan = [];       // pro Feld das gewählte Hintergrundbild (Sand oder Mauer)
 
=======

// Grafiken
let spielerAblauf = [];   // Laufanimation des Spielers (Bilder, mit Wiederholungen)
let mumieAblauf = [];     // Laufanimation der Mumien
let mauerBilder = [];     // mauer_1 ... mauer_4
let sandBilder = [];      // sand1, sand2, sand_3
let schaedelBild;
let schluesselBild;
let bodenPlan = [];       // pro Feld das gewählte Hintergrundbild (Sand oder Mauer)

>>>>>>> origin/main
// =====================================================================
//  MAP
// =====================================================================
//  '#' = Wand, '.' = freier Weg
//  Gegner:  g = Jäger, p = Lauerer, z = Zufaller, f = Feigling
//  1 Zeichen = 1 Feld = 32x32 Pixel
//  Zeilen ohne '#' am Rand (Zeile 4 und 11) sind Warp-Tunnel
let mapPlan = [
  '########################',
  '#......................#',
  '#.####.###.##.###.####.#',
  '#.####.###.##.###.####.#',
  '........................',
  '#.####.#.######.#.####.#',
  '#.####.#.######.#.####.#',
  '#......#........#......#',
  '#.####.#.##..##.#.####.#',
  '#.####.#.#zgpf#.#.####.#',
  '#.####.#.######.#.####.#',
  '........................',
  '#.####.###.##.###.####.#',
  '#.####.###.##.###.####.#',
  '#......................#',
  '########################'
];
 
// =====================================================================
//  SETUP
// =====================================================================
 
function preload() {
<<<<<<< HEAD
  // Spieler: 5 Einzelbilder
  let sp = {
    ebene:  loadImage('player_0002_Ebene-1.png'),
    rechts1: loadImage('player_0003_rechts-1.png'),
    rechts: loadImage('player_0004_rechts.png'),
    links1: loadImage('player_0001_links-1.png'),
    links:  loadImage('player_0000_links.png')
  };
  // Ablauf: Mitte, rechts 1, rechts, rechts 1, Mitte, links 1, links, links 1, (wieder von vorn)
  // Manche Bilder kommen mehrmals vor, sie werden aber nur einmal geladen.
  spielerAblauf = [sp.ebene, sp.rechts1, sp.rechts, sp.rechts1,
                   sp.ebene, sp.links1, sp.links, sp.links1];
 
  // Mumie: nur 4 Bilder (Ebene-1 und Ebene-2 sind fast gleich, sie dienen als Mitte)
  let mu = {
    links:  loadImage('mumie_0000_links.png'),
    ebene2: loadImage('mumie_0001_Ebene-2.png'),
    ebene1: loadImage('mumie_0002_Ebene-1.png'),
    rechts: loadImage('mumie_0003_rechts.png')
  };
  // Ablauf: Mitte, rechts, Mitte, links, (wieder von vorn)
  mumieAblauf = [mu.ebene1, mu.rechts, mu.ebene2, mu.links];
 
  mauerBilder = [
    loadImage('mauer_1.png'),
    loadImage('mauer_2.png'),
    loadImage('mauer_3.png'),
    loadImage('mauer_4.png')      // schlichte Mauer ohne Verzierung
  ];
  sandBilder = [
    loadImage('sand1.png'),
    loadImage('sand2.png'),
    loadImage('sand_3.png')
  ];
  schaedelBild = loadImage('sand_schaedel.png');
  schluesselBild = loadImage('schluessel.png');
=======
  // Spieler: 5 Einzelbilder
  let sp = {
    ebene:  loadImage('player_0002_Ebene-1.png'),
    rechts1: loadImage('player_0003_rechts-1.png'),
    rechts: loadImage('player_0004_rechts.png'),
    links1: loadImage('player_0001_links-1.png'),
    links:  loadImage('player_0000_links.png')
  };
  // Ablauf: Mitte, rechts 1, rechts, rechts 1, Mitte, links 1, links, links 1, (wieder von vorn)
  // Manche Bilder kommen mehrmals vor, sie werden aber nur einmal geladen.
  spielerAblauf = [sp.ebene, sp.rechts1, sp.rechts, sp.rechts1,
                   sp.ebene, sp.links1, sp.links, sp.links1];

  // Mumie: nur 4 Bilder (Ebene-1 und Ebene-2 sind fast gleich, sie dienen als Mitte)
  let mu = {
    links:  loadImage('mumie_0000_links.png'),
    ebene2: loadImage('mumie_0001_Ebene-2.png'),
    ebene1: loadImage('mumie_0002_Ebene-1.png'),
    rechts: loadImage('mumie_0003_rechts.png')
  };
  // Ablauf: Mitte, rechts, Mitte, links, (wieder von vorn)
  mumieAblauf = [mu.ebene1, mu.rechts, mu.ebene2, mu.links];

  mauerBilder = [
    loadImage('mauer_1.png'),
    loadImage('mauer_2.png'),
    loadImage('mauer_3.png'),
    loadImage('mauer_4.png')      // schlichte Mauer ohne Verzierung
  ];
  sandBilder = [
    loadImage('sand1.png'),
    loadImage('sand2.png'),
    loadImage('sand_3.png')
  ];
  schaedelBild = loadImage('sand_schaedel.png');
  schluesselBild = loadImage('schluessel.png');
>>>>>>> origin/main
}
 
function setup() {
  new Canvas(800, 600);
  world.gravity.y = 0;      // keine Schwerkraft nötig
<<<<<<< HEAD
  noSmooth();               // Pixelgrafik scharf lassen
 
  // Wände: bleiben als unsichtbare Hindernisse, gezeichnet werden sie im Hintergrund
=======
  noSmooth();               // Pixelgrafik scharf lassen

  // Wände: bleiben als unsichtbare Hindernisse, gezeichnet werden sie im Hintergrund
>>>>>>> origin/main
  waende = new Group();
  waende.collider = 'static';
  waende.w = 32;
  waende.h = 32;
  waende.tile = '#';            // jedes '#' in mapPlan wird eine Wand
<<<<<<< HEAD
  waende.visible = false;
 
=======
  waende.visible = false;

>>>>>>> origin/main
  // Gegner
  gegner = new Group();
 
  let defs = [
    // [Zeichen in der Map, Typ]
    ['g', 'jaeger'],
    ['p', 'lauerer'],
    ['z', 'zufaller'],
    ['f', 'feigling']
  ];
 
  let typGruppen = [];
  for (let d of defs) {
    let gr = new Group();
    gr.tile = d[0];
    gr.w = 24;
    gr.h = 24;
    gr.rotationLock = true;
    typGruppen.push([gr, d[1]]);
  }
 
  // Map aufbauen (erzeugt Wände und Gegner)
  new Tiles(mapPlan, 0, 0, 32, 32);
<<<<<<< HEAD
 
  // Sicherheitshalber: alle Wände unsichtbar (der Hintergrund zeigt sie)
  for (let w of waende) w.visible = false;
 
  // Jedem Gegner Typ, Wartezeit und Mumien-Grafik geben
  let nr = 0;
=======

  // Sicherheitshalber: alle Wände unsichtbar (der Hintergrund zeigt sie)
  for (let w of waende) w.visible = false;

  // Jedem Gegner Typ, Wartezeit und Mumien-Grafik geben
  let nr = 0;
>>>>>>> origin/main
  for (let [gr, typ] of typGruppen) {
    for (let s of gr) {
      s.typ = typ;                      // bestimmt das Verhalten in draw()
      s.freigabe = VERZOEGERUNG[typ];   // Frame, ab dem er losläuft
<<<<<<< HEAD
      s.animVersatz = nr * 2;           // damit nicht alle im Gleichschritt laufen
      s.winkel = 180;                   // Blickrichtung am Start: nach unten
      nr++;
      s.draw = function () {
        richteAus(s);
        zeichneFigur(s, mumieAblauf, ANI_TAKT_MUMIE, 32, s.winkel + MUMIE_BLICK_OFFSET);
      };
=======
      s.animVersatz = nr * 2;           // damit nicht alle im Gleichschritt laufen
      nr++;
      s.draw = function () {
        zeichneFigur(s, mumieAblauf, ANI_TAKT_MUMIE, 32);
      };
>>>>>>> origin/main
      gegner.add(s);
    }
  }
 
  // Gegner laufen durch einander hindurch, so blockieren sie sich nicht gegenseitig
  for (let a of typGruppen) {
    for (let b of typGruppen) {
      a[0].overlaps(b[0]);
    }
  }
 
  // Spieler
  spieler = new Sprite(32, 32, 24, 24);
  spieler.rotationLock = true;
<<<<<<< HEAD
  spieler.animVersatz = 0;
  spieler.draw = function () {
    zeichneFigur(spieler, spielerAblauf, ANI_TAKT_SPIELER, 22, spielerWinkel + SPIELER_BLICK_OFFSET);
  };
 
=======
  spieler.animVersatz = 0;
  spieler.draw = function () {
    zeichneFigur(spieler, spielerAblauf, ANI_TAKT_SPIELER, 22, spielerWinkel + SPIELER_BLICK_OFFSET);
  };

>>>>>>> origin/main
  // Treffer erkennen wir unten selbst mit overlapping()
  spieler.overlaps(gegner);
<<<<<<< HEAD
 
  // Hintergrund (Sand und Mauern) einmal vorzeichnen
  baueBoden();
 
=======

  // Hintergrund (Sand und Mauern) einmal vorzeichnen
  baueBoden();

>>>>>>> origin/main
  // Punkte: auf jedes freie Feld ('.') kommt ein Punkt, außer an den Warp-Tunneln
  for (let r = 0; r < mapPlan.length; r++) {
    for (let c = 0; c < mapPlan[r].length; c++) {
      if (mapPlan[r][c] !== '.') continue;
      if (c === 0 || c === mapPlan[r].length - 1) continue;
      punkte.push({ c: c, r: r });
    }
  }
 
  startMs = millis();
}
 
// =====================================================================
//  DRAW
// =====================================================================
 
function draw() {
  background(0);
  if (!ende) spielZeit = millis() - startMs;
<<<<<<< HEAD
 
  // ---------- Hintergrund: Sand, Mauern und Schädel ----------
  // Feld c hat seine Mitte bei x = c * 32, deshalb 16 px nach links/oben versetzen
  push();
  imageMode(CORNER);
  for (let r = 0; r < mapPlan.length; r++) {
    for (let c = 0; c < mapPlan[r].length; c++) {
      zeichneBild(bodenPlan[r][c], c * TILE - TILE / 2, r * TILE - TILE / 2, TILE, false);
    }
  }
  for (let s of schaedel) {
    zeichneBild(schaedelBild, s.c * TILE - TILE / 2, s.r * TILE - TILE / 2, TILE, false);
  }
  pop();
 
=======

  // ---------- Hintergrund: Sand, Mauern und Schädel ----------
  // Feld c hat seine Mitte bei x = c * 32, deshalb 16 px nach links/oben versetzen
  push();
  imageMode(CORNER);
  for (let r = 0; r < mapPlan.length; r++) {
    for (let c = 0; c < mapPlan[r].length; c++) {
      zeichneBild(bodenPlan[r][c], c * TILE - TILE / 2, r * TILE - TILE / 2, TILE, false);
    }
  }
  for (let s of schaedel) {
    zeichneBild(schaedelBild, s.c * TILE - TILE / 2, s.r * TILE - TILE / 2, TILE, false);
  }
  pop();

>>>>>>> origin/main
  // ---------- Steuerung Spieler ----------
  spieler.vel.x = 0;
  spieler.vel.y = 0;
 
  let tempo = SPIELER_TEMPO;
 
  if (kb.pressing('left')  || kb.pressing('a')) spieler.vel.x = -tempo;
  if (kb.pressing('right') || kb.pressing('d')) spieler.vel.x = tempo;
  if (kb.pressing('up')    || kb.pressing('w')) spieler.vel.y = -tempo;
  if (kb.pressing('down')  || kb.pressing('s')) spieler.vel.y = tempo;
 
  // Letzte Laufrichtung merken
  if (spieler.vel.x !== 0 || spieler.vel.y !== 0) {
    spielerDX = Math.sign(spieler.vel.x);
    spielerDY = Math.sign(spieler.vel.y);
<<<<<<< HEAD
 
    // Zielwinkel aus der Laufrichtung (auch diagonal) und auf dem kürzesten Weg eindrehen
    let zielWinkel = Math.atan2(spielerDX, -spielerDY) * 180 / Math.PI;
    let diff = ((zielWinkel - spielerWinkel + 540) % 360 + 360) % 360 - 180;
    spielerWinkel += diff * SPIELER_DREHTEMPO;
    spielerWinkel = ((spielerWinkel + 180) % 360 + 360) % 360 - 180;
=======

    // Zielwinkel aus der Laufrichtung (auch diagonal) und auf dem kürzesten Weg eindrehen
    let zielWinkel = Math.atan2(spielerDX, -spielerDY) * 180 / Math.PI;
    let diff = ((zielWinkel - spielerWinkel + 540) % 360 + 360) % 360 - 180;
    spielerWinkel += diff * SPIELER_DREHTEMPO;
    spielerWinkel = ((spielerWinkel + 180) % 360 + 360) % 360 - 180;
>>>>>>> origin/main
  }
 
  let sc = zuFeld(spieler.x);
  let sr = zuFeld(spieler.y);
 
  // Spur aktualisieren, sobald der Spieler ein neues Feld betritt
  let letzte = spur[spur.length - 1];
  if (!letzte || letzte[0] !== sc || letzte[1] !== sr) {
    spur.push([sc, sr]);
    if (spur.length > 60) spur.shift();
  }
 
  // Du läufst nur seitlich und vor dir ist frei -> Zeile zur Feldmitte angleichen
  if (spieler.vel.x !== 0 && spieler.vel.y === 0 &&
      istFrei(sc + Math.sign(spieler.vel.x), sr)) {
    let dy = sr * TILE - spieler.y;
    if (Math.abs(dy) < 10) spieler.vel.y = Math.sign(dy) * Math.min(Math.abs(dy), tempo);
  }
  // Du läufst nur hoch/runter und vor dir ist frei -> Spalte zur Feldmitte angleichen
  if (spieler.vel.y !== 0 && spieler.vel.x === 0 &&
      istFrei(sc, sr + Math.sign(spieler.vel.y))) {
    let dx = sc * TILE - spieler.x;
    if (Math.abs(dx) < 10) spieler.vel.x = Math.sign(dx) * Math.min(Math.abs(dx), tempo);
  }
 
  // ---------- Kartenrand und Warp-Tunnel ----------
  let mapBreite = mapPlan[0].length * TILE;
  let mapHoehe = mapPlan.length * TILE;
  let halbSpieler = spieler.w / 2;
 
  // links hinaus -> rechts wieder herein (und umgekehrt)
  if (spieler.x < 0) spieler.x = mapBreite - TILE;
  if (spieler.x > mapBreite - TILE) spieler.x = 0;
  if (spieler.y < halbSpieler) spieler.y = halbSpieler;
  if (spieler.y > mapHoehe - halbSpieler) spieler.y = mapHoehe - halbSpieler;
 
  // ---------- Punkte einsammeln ----------
  // rückwärts durchlaufen, damit splice() sicher ist
  for (let i = punkte.length - 1; i >= 0; i--) {
    let p = punkte[i];
    if (aufFeld(p.c, p.r)) {
      punkte.splice(i, 1);
    }
  }
 
  // ---------- Phase 2 ----------
  // Alle Punkte gesammelt: Schlüssel erscheinen, alle Gegner laufen mit 90 % des
  // Spielertempos und dürfen die Warp-Tunnel benutzen (kurzer Hinweis)
  if (!phase2 && punkte.length === 0) {
    phase2 = true;
    hinweisBis = frameCount + HINWEIS_DAUER;
    orbs = ORB_FELDER.map(function (f) { return { c: f[0], r: f[1] }; });
  }
<<<<<<< HEAD
 
  // Schlüssel einsammeln; sind alle 4 geholt, erscheint das Secretorb
=======

  // Schlüssel einsammeln; sind alle 4 geholt, erscheint das Secretorb
>>>>>>> origin/main
  for (let i = orbs.length - 1; i >= 0; i--) {
    let o = orbs[i];
    if (aufFeld(o.c, o.r)) {
      orbs.splice(i, 1);
      if (orbs.length === 0) secretOrb = zufallsFeld();
    }
  }
 
  // Secretorb einsammeln: Spruch anzeigen, Spieler und alle Gegner werden rot
  if (secretOrb && aufFeld(secretOrb.c, secretOrb.r)) {
    secretOrb = null;
    secretGeholt = true;   // färbt Spieler und Mumien rot (siehe zeichneFigur)
  }
<<<<<<< HEAD
 
  // Ausgang: offen, sobald alle 4 Schlüssel geholt sind. Betreten beendet das Spiel
=======

  // Ausgang: offen, sobald alle 4 Schlüssel geholt sind. Betreten beendet das Spiel
>>>>>>> origin/main
  let ausgangOffen = phase2 && orbs.length === 0;
  if (ausgangOffen && aufFeld(AUSGANG.c, AUSGANG.r)) {
    ende = true;
  }
<<<<<<< HEAD
 
  // ---------- Ausgang und Schlüssel zeichnen ----------
=======

  // ---------- Ausgang und Schlüssel zeichnen ----------
>>>>>>> origin/main
  push();
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  textSize(10);
  if (phase2) {
    if (ausgangOffen) fill(0, 200, 80); else fill(70);
    noStroke();
    rect(AUSGANG.c * TILE, AUSGANG.r * TILE, 28, 28);
    fill(255);
    text('EXIT', AUSGANG.c * TILE, AUSGANG.r * TILE);
  }
<<<<<<< HEAD
  pop();
 
=======
  pop();

>>>>>>> origin/main
  for (let o of orbs) {
    zeichneSchluessel(o.c, o.r, false);
  }
  if (secretOrb) {
    zeichneSchluessel(secretOrb.c, secretOrb.r, true);   // lila eingefärbt
  }
<<<<<<< HEAD
 
=======

>>>>>>> origin/main
  // ---------- Punkte, Anzeigen und Hinweise zeichnen ----------
  push();
  noStroke();
  fill(255, 220, 150);
  for (let p of punkte) {
    circle(p.c * TILE, p.r * TILE, 6);
  }
 
  fill('white');
  textSize(20);
 
  // Tode links
  textAlign(LEFT, CENTER);
  if (ende) {
    text('Tode: ' + tode + '   GEWONNEN!', 16, 560);
    noLoop();                // Spiel anhalten
  } else {
    text('Tode: ' + tode, 16, 560);
  }
 
  // Timer in der Mitte
  textAlign(CENTER, CENTER);
  text('Zeit: ' + zeitText(spielZeit), 384, 560);
<<<<<<< HEAD
 
  // Schlüssel-Zähler rechts
=======

  // Schlüssel-Zähler rechts
>>>>>>> origin/main
  textAlign(RIGHT, CENTER);
  if (phase2) {
    text('Schlüssel: ' + (ORB_FELDER.length - orbs.length) + '/' + ORB_FELDER.length, 750, 560);
  }
 
  // Spruch des Secretorbs unten in der Mitte
  if (secretGeholt) {
    fill(255, 60, 60);
    textAlign(CENTER, CENTER);
    text('Proletarier aller Länder vereinigt euch!', 384, 588);
  }
 
  // Warp-Hinweis: blinkt kurz, wenn die Gegner die Tunnel nutzen dürfen
  if (frameCount < hinweisBis && Math.floor(frameCount / 20) % 2 === 0) {
    fill(255, 215, 0);
    textSize(18);
    textAlign(CENTER, CENTER);
    text('Achtung: Die Gegner können jetzt warpen!', 384, 530);
  }
  pop();
 
  // ---------- Gegner-KI ----------
  for (let g of gegner) {
 
    // Gegner wartet (Spielstart oder nach Treffer)
    if (frameCount < g.freigabe) {
      g.vel.x = 0;
      g.vel.y = 0;
      continue;
    }
 
    // Nach dem Secretorb: alle gehen in einer Reihe hinter dir her
    if (secretGeholt) {
      let platz = Math.max(0, spur.length - 1 - Math.round(ABSTAND * (gegner.indexOf(g) + 1)));
      let wo = spur[platz];
      let weg = findePfad(zuFeld(g.x), zuFeld(g.y), wo[0], wo[1]);
      if (weg && weg.length > 1) {
        bewegeZu(g, { x: weg[1][0] * TILE, y: weg[1][1] * TILE }, SPIELER_TEMPO * 0.9, weg);
      } else {
        g.vel.x = 0;
        g.vel.y = 0;
      }
      continue;
    }
 
    // Felder von Gegner (gc, gr) und Spieler (pc, pr)
    let gc = zuFeld(g.x), gr = zuFeld(g.y);
    let pc = zuFeld(spieler.x), pr = zuFeld(spieler.y);
 
    // Kürzester Weg zum Spieler und seine Länge in Feldern
    let pfadSpieler = findePfad(gc, gr, pc, pr);
    let dist = pfadSpieler ? pfadSpieler.length - 1 : Infinity;
 
    let pfad = null;                                // Weg, dem der Gegner folgt
    let endZiel = { x: spieler.x, y: spieler.y };   // Zielpunkt, falls er schon auf dem Zielfeld steht
    let verfolgen = false;                          // true = zielgerichtet laufen, false = herumstreifen
<<<<<<< HEAD
 
    // ----- Jäger: immer direkt hinter dir her -----
=======

    // ----- Jäger: immer direkt hinter dir her -----
>>>>>>> origin/main
    if (g.typ === 'jaeger') {
      verfolgen = dist <= SICHTWEITE;
      pfad = pfadSpieler;
<<<<<<< HEAD
 
    // ----- Lauerer: will dir den Weg abschneiden -----
=======

    // ----- Lauerer: will dir den Weg abschneiden -----
>>>>>>> origin/main
    } else if (g.typ === 'lauerer') {
      if (dist <= 3) {
        // ganz nah: direkt zum Spieler, sonst kreist er um dich herum
        verfolgen = true;
        pfad = pfadSpieler;
      } else {
        // Ziel: 4 Felder vor dem Spieler in dessen Laufrichtung
        let tc = pc + spielerDX * 4;
        let tr = pr + spielerDY * 4;
        // Liegt das Ziel in einer Wand, schrittweise zurück zum Spieler
        while (!istFrei(tc, tr) && (tc !== pc || tr !== pr)) {
          tc -= spielerDX;
          tr -= spielerDY;
        }
        pfad = findePfad(gc, gr, tc, tr);
        endZiel = { x: tc * TILE, y: tr * TILE };
        verfolgen = pfad !== null && dist <= SICHTWEITE;
      }
<<<<<<< HEAD
 
    // ----- Zufaller: streift herum, greift nur bei großer Nähe an -----
=======

    // ----- Zufaller: streift herum, greift nur bei großer Nähe an -----
>>>>>>> origin/main
    } else if (g.typ === 'zufaller') {
      verfolgen = dist <= 5;
      pfad = pfadSpieler;
<<<<<<< HEAD
 
    // ----- Feigling: greift aus der Ferne an, flieht aus der Nähe -----
=======

    // ----- Feigling: greift aus der Ferne an, flieht aus der Nähe -----
>>>>>>> origin/main
    } else if (g.typ === 'feigling') {
      verfolgen = true;
      // Hysterese: ab 6 Feldern flieht er, erst ab 9 Feldern greift er wieder an.
      // Dazwischen bleibt der letzte Zustand, sonst zittert er an der Grenze hin und her.
      if (dist <= 6) g.flieht = true;
      else if (dist >= 9) g.flieht = false;
      if (!g.flieht) {
        pfad = pfadSpieler;                         // weit weg: angreifen
      } else {
        let ecke = fluchtEcke(g);                   // nah dran: Flucht in eine Ecke, die er vor dir erreicht
        pfad = findePfad(gc, gr, ecke[0], ecke[1]);
        endZiel = { x: ecke[0] * TILE, y: ecke[1] * TILE };
      }
    }
 
    // Tempo des Gegners: in Phase 2 laufen alle gleich schnell
    let gTempo = phase2 ? SPIELER_TEMPO * 0.9 : TEMPO[g.typ];
 
    // ----- Bewegung ausführen -----
    if (verfolgen && pfad) {
      g.nachsteC = null;   // altes Streif-Ziel vergessen
      // Ziel ist die Mitte des nächsten Feldes auf dem Weg
      let ziel = pfad.length > 1
        ? { x: pfad[1][0] * TILE, y: pfad[1][1] * TILE }
        : endZiel;
      bewegeZu(g, ziel, gTempo, pfad);
    } else {
      streife(g, gTempo);
    }
  }
 
  // ---------- Treffer: Spieler respawnt in einer zufälligen Ecke, Gegner laufen weiter ----------
  if (!secretGeholt && frameCount >= schutzBis && spieler.overlapping(gegner)) {
    tode++;
<<<<<<< HEAD
 
    // An der Stelle des Todes bleibt ein Schädel im Sand liegen
    let tc = zuFeld(spieler.x), tr = zuFeld(spieler.y);
    let schonDa = schaedel.some(function (s) { return s.c === tc && s.r === tr; });
    if (!schonDa && istFrei(tc, tr)) schaedel.push({ c: tc, r: tr });
 
=======

    // An der Stelle des Todes bleibt ein Schädel im Sand liegen
    let tc = zuFeld(spieler.x), tr = zuFeld(spieler.y);
    let schonDa = schaedel.some(function (s) { return s.c === tc && s.r === tr; });
    if (!schonDa && istFrei(tc, tr)) schaedel.push({ c: tc, r: tr });

>>>>>>> origin/main
    // Ecken aussortieren, bei denen ein Gegner weniger als 6 Felder Weg entfernt ist
    let sichere = ECKEN.filter(function (e) {
      for (let g of gegner) {
        let p = findePfad(zuFeld(g.x), zuFeld(g.y), e[0], e[1]);
        if (p && p.length - 1 < 6) return false;
      }
      return true;
    });
 
    // zufällige Ecke wählen (Notfall: irgendeine, falls alle Ecken bedroht sind)
    let wahl = random(sichere.length > 0 ? sichere : ECKEN);
    spieler.x = wahl[0] * TILE;
    spieler.y = wahl[1] * TILE;
 
    // 1,5 Sekunden Schutz nach dem Respawn
    schutzBis = frameCount + 90;
  }
 
  // Während der Schutzzeit blinkt der Spieler
  spieler.visible = frameCount >= schutzBis || Math.floor(frameCount / 6) % 2 === 0;
}
 
// =====================================================================
<<<<<<< HEAD
//  GRAFIK-FUNKTIONEN
// =====================================================================
 
// Wählt einmal für jedes Feld das Hintergrundbild aus (damit es nicht flackert).
// Mauer: meist die schlichte (mauer_4), manchmal eine verzierte (mauer_1 bis 3).
function baueBoden() {
  for (let r = 0; r < mapPlan.length; r++) {
    bodenPlan[r] = [];
    for (let c = 0; c < mapPlan[r].length; c++) {
      if (mapPlan[r][c] === '#') {
        bodenPlan[r][c] = random() < 0.6 ? mauerBilder[3] : random(mauerBilder.slice(0, 3));
      } else {
        bodenPlan[r][c] = random(sandBilder);   // auch unter den Gegner-Startfeldern liegt Sand
      }
    }
  }
}
 
// Zeichnet ein Bild immer in seiner echten Größe. "nativ" ist die Breite der
// Originaldatei in Pixeln (Kachel 32, Mumie 32, Spieler 22, Schlüssel 32).
// Die Höhe wird danach berechnet. So bleibt das Bild gleich groß, egal wie die
// Umgebung die Bildgröße meldet (z. B. bei Bildschirm-Skalierung von 150 %).
function zeichneBild(bild, x, y, nativ, zentriert) {
  if (!bild || !bild.width) return;
  let w = nativ;
  let h = Math.round(bild.height * nativ / bild.width);
  if (zentriert) {
    x -= Math.floor(w / 2);
    y -= Math.floor(h / 2);
  }
  image(bild, x, y, w, h);
}
 
// Dreht eine Mumie in ihre Laufrichtung (0 = oben, 90 = rechts, 180 = unten, -90 = links).
// Steht sie still, behält sie ihre letzte Blickrichtung.
function richteAus(sp) {
  let dx = Math.abs(sp.vel.x) > 0.1 ? Math.sign(sp.vel.x) : 0;
  let dy = Math.abs(sp.vel.y) > 0.1 ? Math.sign(sp.vel.y) : 0;
  if (dx === 0 && dy === 0) return;
 
  let ziel = Math.atan2(dx, -dy) * 180 / Math.PI;
  let diff = ((ziel - sp.winkel + 540) % 360 + 360) % 360 - 180;
  sp.winkel += diff * MUMIE_DREHTEMPO;
  sp.winkel = ((sp.winkel + 180) % 360 + 360) % 360 - 180;
}
 
// Zeichnet eine animierte Figur (Spieler oder Mumie) in der Mitte ihres Sprites.
// Steht die Figur, zeigt sie das erste Bild des Ablaufs; läuft sie, läuft der Ablauf durch.
// Nach dem Secretorb werden alle Figuren rot eingefärbt.
function zeichneFigur(sp, ablauf, takt, nativ, winkel) {
  let bewegt = sp.vel.x !== 0 || sp.vel.y !== 0;
  sp.animZaehler = bewegt ? (sp.animZaehler || 0) + 1 : 0;
 
  let versatz = bewegt ? (sp.animVersatz || 0) : 0;
  let i = Math.floor((sp.animZaehler + versatz) / takt) % ablauf.length;
  let bild = ablauf[i];
 
  push();
  imageMode(CORNER);
  if (winkel) {
    angleMode(DEGREES);
    rotate(winkel);          // um die Mitte des Sprites drehen
  }
  if (secretGeholt) tint(255, 70, 70);
  zeichneBild(bild, 0, 0, nativ, true);
  pop();
}
 
// Zeichnet einen Schlüssel auf Feld (c, r), mit leichtem Auf und Ab.
// lila = true färbt ihn für das Secretorb ein.
function zeichneSchluessel(c, r, lila) {
  let wippe = Math.round(2 * Math.sin(frameCount * 0.1));
  push();
  imageMode(CORNER);
  if (lila) tint(200, 80, 255);
  zeichneBild(schluesselBild, c * TILE, r * TILE + wippe, 32, true);
  pop();
}
 
// =====================================================================
=======
//  GRAFIK-FUNKTIONEN
// =====================================================================

// Wählt einmal für jedes Feld das Hintergrundbild aus (damit es nicht flackert).
// Mauer: meist die schlichte (mauer_4), manchmal eine verzierte (mauer_1 bis 3).
function baueBoden() {
  for (let r = 0; r < mapPlan.length; r++) {
    bodenPlan[r] = [];
    for (let c = 0; c < mapPlan[r].length; c++) {
      if (mapPlan[r][c] === '#') {
        bodenPlan[r][c] = random() < 0.6 ? mauerBilder[3] : random(mauerBilder.slice(0, 3));
      } else {
        bodenPlan[r][c] = random(sandBilder);   // auch unter den Gegner-Startfeldern liegt Sand
      }
    }
  }
}

// Zeichnet ein Bild immer in seiner echten Größe. "nativ" ist die Breite der
// Originaldatei in Pixeln (Kachel 32, Mumie 32, Spieler 22, Schlüssel 32).
// Die Höhe wird danach berechnet. So bleibt das Bild gleich groß, egal wie die
// Umgebung die Bildgröße meldet (z. B. bei Bildschirm-Skalierung von 150 %).
function zeichneBild(bild, x, y, nativ, zentriert) {
  if (!bild || !bild.width) return;
  let w = nativ;
  let h = Math.round(bild.height * nativ / bild.width);
  if (zentriert) {
    x -= Math.floor(w / 2);
    y -= Math.floor(h / 2);
  }
  image(bild, x, y, w, h);
}

// Zeichnet eine animierte Figur (Spieler oder Mumie) in der Mitte ihres Sprites.
// Steht die Figur, zeigt sie das erste Bild des Ablaufs; läuft sie, läuft der Ablauf durch.
// Nach dem Secretorb werden alle Figuren rot eingefärbt.
function zeichneFigur(sp, ablauf, takt, nativ, winkel) {
  let bewegt = sp.vel.x !== 0 || sp.vel.y !== 0;
  sp.animZaehler = bewegt ? (sp.animZaehler || 0) + 1 : 0;

  let versatz = bewegt ? (sp.animVersatz || 0) : 0;
  let i = Math.floor((sp.animZaehler + versatz) / takt) % ablauf.length;
  let bild = ablauf[i];

  push();
  imageMode(CORNER);
  if (winkel) {
    angleMode(DEGREES);
    rotate(winkel);          // um die Mitte des Sprites drehen
  }
  if (secretGeholt) tint(255, 70, 70);
  zeichneBild(bild, 0, 0, nativ, true);
  pop();
}

// Zeichnet einen Schlüssel auf Feld (c, r), mit leichtem Auf und Ab.
// lila = true färbt ihn für das Secretorb ein.
function zeichneSchluessel(c, r, lila) {
  let wippe = Math.round(2 * Math.sin(frameCount * 0.1));
  push();
  imageMode(CORNER);
  if (lila) tint(200, 80, 255);
  zeichneBild(schluesselBild, c * TILE, r * TILE + wippe, 32, true);
  pop();
}

// =====================================================================
>>>>>>> origin/main
//  HILFSFUNKTIONEN
// =====================================================================
 
// Pixel -> Feldnummer (Feld c hat seine Mitte bei x = c * 32)
function zuFeld(p) {
  return Math.round(p / TILE);
}
 
// Millisekunden -> "MM:SS.t"
function zeitText(ms) {
  let s = Math.floor(ms / 1000);
  let min = Math.floor(s / 60);
  let sek = s % 60;
  let zehntel = Math.floor((ms % 1000) / 100);
  return nf(min, 2) + ':' + nf(sek, 2) + '.' + zehntel;
}
 
// Steht der Spieler auf der Mitte von Feld (c, r)? (näher als 14 px)
function aufFeld(c, r) {
  return Math.hypot(spieler.x - c * TILE, spieler.y - r * TILE) < 14;
}
 
// Ist das Feld (Spalte c, Zeile r) innerhalb der Map und keine Wand?
function istFrei(c, r) {
  return r >= 0 && r < mapPlan.length &&
         c >= 0 && c < mapPlan[0].length &&
         mapPlan[r][c] !== '#';
}
 
// Zufälliges freies Feld für das Secretorb (mindestens 8 Felder vom Spieler entfernt,
// nicht der Ausgang, nicht an den Warp-Tunneln)
function zufallsFeld() {
  let kandidaten = [];
  for (let r = 0; r < mapPlan.length; r++) {
    for (let c = 0; c < mapPlan[r].length; c++) {
      if (mapPlan[r][c] !== '.') continue;
      if (c === AUSGANG.c && r === AUSGANG.r) continue;
      if (c === 0 || c === mapPlan[r].length - 1) continue;
      if (Math.hypot(c - zuFeld(spieler.x), r - zuFeld(spieler.y)) > 8) kandidaten.push({ c: c, r: r });
    }
  }
  return random(kandidaten);
}
 
// Fluchtecke des Feiglings: eine Ecke, die er früher erreicht als der Spieler
// und die möglichst weit vom Spieler weg liegt. Die gewählte Ecke bleibt gespeichert,
// bis er sie erreicht hat oder der Spieler näher dran ist als er.
function fluchtEcke(g) {
  let gc = zuFeld(g.x), gr = zuFeld(g.y);
  let pc = zuFeld(spieler.x), pr = zuFeld(spieler.y);
 
  let e = g.fluchtEcke;
  if (e) {
    let dg = findePfad(gc, gr, e[0], e[1]).length - 1;
    let ds = findePfad(pc, pr, e[0], e[1]).length - 1;
    if (dg > 0 && ds > dg) return e;
  }
 
  let beste = null;
  let bestScore = -Infinity;
  for (let k of ECKEN) {
    let dg = findePfad(gc, gr, k[0], k[1]).length - 1;
    let ds = findePfad(pc, pr, k[0], k[1]).length - 1;
    if (dg === 0) continue;               // dort steht er schon
    if (ds - dg > bestScore) {
      bestScore = ds - dg;
      beste = k;
    }
  }
  g.fluchtEcke = beste || ECKEN[0];
  return g.fluchtEcke;
}
 
// Breitensuche (BFS): kürzester Weg von Start- zu Zielfeld.
// Gibt eine Liste von Feldern [[c,r], ...] von Start bis Ziel zurück,
// oder null, wenn es keinen Weg gibt.
function findePfad(startC, startR, zielC, zielR) {
  let key = (c, r) => c + ',' + r;     // eindeutiger Name pro Feld
  let queue = [[startC, startR]];      // Felder, die noch untersucht werden
  let kommtVon = {};                   // merkt sich pro Feld das Vorgängerfeld
  kommtVon[key(startC, startR)] = null;
 
  while (queue.length > 0) {
    let [c, r] = queue.shift();
 
    // Ziel erreicht: Weg über die Vorgänger rückwärts zusammensetzen
    if (c === zielC && r === zielR) {
      let pfad = [];
      let aktuell = [c, r];
      while (aktuell) {
        pfad.unshift(aktuell);
        aktuell = kommtVon[key(aktuell[0], aktuell[1])];
      }
      return pfad;
    }
 
    // Alle noch unbesuchten freien Nachbarfelder in die Warteschlange
    for (let [dc, dr] of RICHTUNGEN) {
      let nc = c + dc;
      let nr = r + dr;
      // ab Phase 2: am linken/rechten Rand auf die andere Seite springen
      if (phase2 && dr === 0) nc = (nc + mapPlan[0].length) % mapPlan[0].length;
      if (istFrei(nc, nr) && !(key(nc, nr) in kommtVon)) {
        kommtVon[key(nc, nr)] = [c, r];
        queue.push([nc, nr]);
      }
    }
  }
  return null; // kein Weg gefunden
}
 
// Bewegt einen Gegner entlang des Pfades, immer nur auf EINER Achse.
// Erst wird in die Mitte des Ganges ausgerichtet, dann gelaufen.
// So schneidet er keine Ecken und bleibt nicht an Wänden hängen.
function bewegeZu(g, ziel, tempo, pfad) {
  g.vel.x = 0;
  g.vel.y = 0;
 
  // Warp-Schritt: erst in die Feldmitte laufen, dann auf die andere Seite springen
  if (pfad.length > 1 && Math.abs(pfad[1][0] - pfad[0][0]) > 1) {
    let mitteX = zuFeld(g.x) * TILE;
    if (Math.abs(g.x - mitteX) < 3) {
      g.x = pfad[1][0] * TILE;
    } else {
      g.vel.x = Math.sign(mitteX - g.x) * tempo;
    }
    return;
  }
 
  // Mitte des Feldes, auf dem der Gegner gerade steht
  let cx = zuFeld(g.x) * TILE;
  let cy = zuFeld(g.y) * TILE;
 
  // Geht der nächste Schritt seitlich oder nach oben/unten?
  let horizontal = pfad.length > 1 && pfad[1][0] !== pfad[0][0];
  let vertikal   = pfad.length > 1 && pfad[1][1] !== pfad[0][1];
 
  if (horizontal) {
    // erst in die Mitte der Zeile, dann seitlich laufen
    if (Math.abs(g.y - cy) > 1) g.vel.y = Math.sign(cy - g.y) * tempo;
    else g.vel.x = Math.sign(ziel.x - g.x) * tempo;
  } else if (vertikal) {
    // erst in die Mitte der Spalte, dann hoch/runter laufen
    if (Math.abs(g.x - cx) > 1) g.vel.x = Math.sign(cx - g.x) * tempo;
    else g.vel.y = Math.sign(ziel.y - g.y) * tempo;
  } else {
    // schon auf dem Zielfeld: direkt zum Zielpunkt (Toleranz von 1 px gegen Zittern)
    g.vel.x = Math.abs(ziel.x - g.x) > 1 ? Math.sign(ziel.x - g.x) * tempo : 0;
    g.vel.y = Math.abs(ziel.y - g.y) > 1 ? Math.sign(ziel.y - g.y) * tempo : 0;
  }
}
 
// Zufälliges Herumstreifen, Feld für Feld.
// An jedem Feld wird ein zufälliger freier Nachbar gewählt, ohne gleich
// wieder umzudrehen (außer in Sackgassen).
function streife(g, tempo) {
  let c = zuFeld(g.x);
  let r = zuFeld(g.y);
 
  // Sind wir am aktuellen Streif-Ziel angekommen (oder gibt es noch keins)?
  let angekommen = g.nachsteC == null ||
    (Math.abs(g.x - g.nachsteC * TILE) < 2 && Math.abs(g.y - g.nachsteR * TILE) < 2);
 
  if (angekommen) {
    // Alle freien Nachbarfelder sammeln, außer dem, von dem wir kamen
    let optionen = [];
    for (let [dc, dr] of RICHTUNGEN) {
      let nc = c + dc;
      let nr = r + dr;
      if (!istFrei(nc, nr)) continue;
      if (nc === g.vorC && nr === g.vorR) continue;
      optionen.push([nc, nr]);
    }
    // Sackgasse: dann doch zurück
    if (optionen.length === 0) optionen.push([g.vorC ?? c, g.vorR ?? r]);
 
    let wahl = random(optionen);
    g.vorC = c;
    g.vorR = r;
    g.nachsteC = wahl[0];
    g.nachsteR = wahl[1];
  }
 
  // Zum gewählten Nachbarfeld laufen
  bewegeZu(
    g,
    { x: g.nachsteC * TILE, y: g.nachsteR * TILE },
    tempo,
    [[c, r], [g.nachsteC, g.nachsteR]]
  );
}
 
