// ===================== KONSTANTEN =====================
const TILE = 32;                 // Feldgröße in Pixeln
const SPIELER_TEMPO = 2;
const SICHTWEITE = 10;           // so weit "sieht" ein Gegner den Spieler (Felder)
const TEMPO = { jaeger: 1.6, lauerer: 1.5, zufaller: 1.3, feigling: 1.5 };
const VERZOEGERUNG = { jaeger: 0, lauerer: 120, zufaller: 240, feigling: 360 };   // Frames
const RICHTUNGEN = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const ORB_FELDER = [[4, 4], [19, 4], [4, 11], [19, 11]];   // Schlüssel
const AUSGANG = { c: 1, r: 7 };
const ECKEN = [[1, 1], [22, 1], [1, 14], [22, 14]];
const ABSTAND = 1;               // Abstand der Gegner in der Reihe (Kommunismusmodus)
const HINWEIS_DAUER = 180;       // Frames
const ANI_TAKT_SPIELER = 5, ANI_TAKT_MUMIE = 8;   // kleiner = schneller
 
// Drehung: 1 = sofort, kleiner = weicher. Offset in Grad, falls "vorne" im Bild woanders liegt.
const SPIELER_DREHTEMPO = 0.5, SPIELER_BLICK_OFFSET = 180;
// Mumien: false = aufrecht + spiegeln, true = in Laufrichtung drehen (Bild schaut nach unten)
const MUMIE_DREHEN = true, MUMIE_DREHTEMPO = 0.3, MUMIE_BLICK_OFFSET = -180;
 
// ===================== VARIABLEN =====================
let spielerlv2, gegner;
let spielerDX = 0, spielerDY = 0;
let spielerWinkel = 90;          // 0 = oben, 90 = rechts, 180 = unten, -90 = links
let startMs = 0, spielZeit = 0;
let punkte = [], tode = 0, schaedel = [];
let schutzBis = 0, hinweisBis = 0;
let orbs = [], phase2 = false, secretOrb = null, secretGeholt = false, ende = false;
let spur = [];                   // zuletzt betretene Felder (neuestes zuletzt)
let spielerAblauf = [], mumieAblauf = [], mauerBilder = [], sandBilder = [];
let schaedelBild, schluesselBild, bodenPlan = [];
 
// '#' = Wand, '.' = Weg, g/p/z/f = Gegner (Jäger, Lauerer, Zufaller, Feigling)
// Zeilen 4 und 11 ohne '#' am Rand sind Warp-Tunnel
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
 
// ===================== SETUP =====================
function preload() {
  let l = loadImage;
  let sp = { m: l('player_0002_Ebene-1.png'), r1: l('player_0003_rechts-1.png'), r: l('player_0004_rechts.png'),
             l1: l('player_0001_links-1.png'), l: l('player_0000_links.png') };
  spielerAblauf = [sp.m, sp.r1, sp.r, sp.r1, sp.m, sp.l1, sp.l, sp.l1];
 
  let mu = { l: l('Unbenannt-1_0000_links.png'), r: l('Unbenannt-1_0001_rechts.png'),
             m: l('Unbenannt-1_0003_mitte.png'), m1: l('Unbenannt-1_0002_mitte-1.png') };
  mumieAblauf = [mu.m, mu.r, mu.m1, mu.l];
 
  mauerBilder = [1, 2, 3, 4].map(i => l('mauer_' + i + '.png'));   // mauer_4 = schlicht
  sandBilder = ['sand1.png', 'sand2.png', 'sand_3.png'].map(f => l(f));
  schaedelBild = l('sand_schaedel.png');
  schluesselBild = l('schluessel.png');
}
 
function setup() {
  new Canvas(800, 600);
  world.gravity.y = 0;
  noSmooth();
 
  // Wände: unsichtbare Hindernisse (gezeichnet wird im Hintergrund)
  let waende = new Group();
  waende.collider = 'static';
  waende.w = waende.h = 32;
  waende.tile = '#';
  waende.visible = false;
 
  gegner = new Group();
  let typGruppen = [['g', 'jaeger'], ['p', 'lauerer'], ['z', 'zufaller'], ['f', 'feigling']].map(([zeichen, typ]) => {
    let gr = new Group();
    gr.tile = zeichen;
    gr.w = gr.h = 24;
    gr.rotationLock = true;
    return [gr, typ];
  });
 
  new Tiles(mapPlan, 0, 0, 32, 32);
  for (let w of waende) w.visible = false;
 
  let nr = 0;
  for (let [gr, typ] of typGruppen) {
    for (let s of gr) {
      s.typ = typ;
      s.freigabe = VERZOEGERUNG[typ];   // Frame, ab dem er losläuft
      s.animVersatz = nr++ * 2;         // nicht alle im Gleichschritt
      s.winkel = 180;
      s.draw = function () {
        if (MUMIE_DREHEN) richteAus(s);
        else if (Math.abs(s.vel.x) > 0.1) s.links = s.vel.x < 0;
        zeichneFigur(s, mumieAblauf, ANI_TAKT_MUMIE, 30,
                     MUMIE_DREHEN ? s.winkel + MUMIE_BLICK_OFFSET : 0, !MUMIE_DREHEN && s.links);
      };
      gegner.add(s);
    }
  }
 
  // Gegner blockieren sich nicht gegenseitig
  for (let a of typGruppen) for (let b of typGruppen) a[0].overlaps(b[0]);
 
  spielerlv2 = new Sprite(32, 32, 24, 24);
  spielerlv2.rotationLock = true;
  spielerlv2.animVersatz = 0;
  spielerlv2.draw = () => zeichneFigur(spielerlv2, spielerAblauf, ANI_TAKT_SPIELER, 22, spielerWinkel + SPIELER_BLICK_OFFSET);
  spielerlv2.overlaps(gegner);
 
  baueBoden();
  punkte = freieFelder();
  startMs = millis();
}
 
// ===================== DRAW =====================
function draw() {
  background(0);
  if (!ende) spielZeit = millis() - startMs;
 
  // Hintergrund
  push();
  imageMode(CORNER);
  for (let r = 0; r < mapPlan.length; r++)
    for (let c = 0; c < mapPlan[r].length; c++) feldBild(bodenPlan[r][c], c, r);
  for (let s of schaedel) feldBild(schaedelBild, s.c, s.r);
  pop();
 
  // ----- Steuerung -----
  let tempo = SPIELER_TEMPO;
  let taste = (a, b) => kb.pressing(a) || kb.pressing(b);
  spielerlv2.vel.x = 0;
  spielerlv2.vel.y = 0;
  if (taste('left', 'a')) spielerlv2.vel.x = -tempo;
  if (taste('right', 'd')) spielerlv2.vel.x = tempo;
  if (taste('up', 'w')) spielerlv2.vel.y = -tempo;
  if (taste('down', 's')) spielerlv2.vel.y = tempo;
 
  if (spielerlv2.vel.x !== 0 || spielerlv2.vel.y !== 0) {
    spielerDX = Math.sign(spielerlv2.vel.x);
    spielerDY = Math.sign(spielerlv2.vel.y);
    spielerWinkel = dreheZu(spielerWinkel, spielerDX, spielerDY, SPIELER_DREHTEMPO);
  }
 
  let sc = zuFeld(spielerlv2.x), sr = zuFeld(spielerlv2.y);
 
  // Spur aktualisieren
  let letzte = spur[spur.length - 1];
  if (!letzte || letzte[0] !== sc || letzte[1] !== sr) {
    spur.push([sc, sr]);
    if (spur.length > 60) spur.shift();
  }
 
  // In der Gangmitte einrasten
  if (spielerlv2.vel.x !== 0 && spielerlv2.vel.y === 0 && istFrei(sc + Math.sign(spielerlv2.vel.x), sr)) {
    let dy = sr * TILE - spielerlv2.y;
    if (Math.abs(dy) < 10) spielerlv2.vel.y = Math.sign(dy) * Math.min(Math.abs(dy), tempo);
  }
  if (spielerlv2.vel.y !== 0 && spielerlv2.vel.x === 0 && istFrei(sc, sr + Math.sign(spielerlv2.vel.y))) {
    let dx = sc * TILE - spielerlv2.x;
    if (Math.abs(dx) < 10) spielerlv2.vel.x = Math.sign(dx) * Math.min(Math.abs(dx), tempo);
  }
 
  // Kartenrand und Warp-Tunnel
  let breite = mapPlan[0].length * TILE, hoehe = mapPlan.length * TILE, halb = spielerlv2.w / 2;
  if (spielerlv2.x < 0) spielerlv2.x = breite - TILE;
  if (spielerlv2.x > breite - TILE) spielerlv2.x = 0;
  spielerlv2.y = constrain(spielerlv2.y, halb, hoehe - halb);
 
  // Punkte einsammeln
  punkte = punkte.filter(p => !aufFeld(p.c, p.r));
 
  // Phase 2: Schlüssel erscheinen, Gegner dürfen warpen
  if (!phase2 && punkte.length === 0) {
    phase2 = true;
    hinweisBis = frameCount + HINWEIS_DAUER;
    orbs = ORB_FELDER.map(([c, r]) => ({ c, r }));
  }
 
  // Schlüssel einsammeln; sind alle geholt, erscheint das Secretorb
  let vorher = orbs.length;
  orbs = orbs.filter(o => !aufFeld(o.c, o.r));
  if (vorher > 0 && orbs.length === 0) secretOrb = zufallsFeld();
 
  // Secretorb: Spieler und Gegner werden rot
  if (secretOrb && aufFeld(secretOrb.c, secretOrb.r)) {
    secretOrb = null;
    secretGeholt = true;
  }
 
  // Ausgang
  let ausgangOffen = phase2 && orbs.length === 0;
  if (ausgangOffen && aufFeld(AUSGANG.c, AUSGANG.r)) ende = true;
 
  // ----- Ausgang und Schlüssel zeichnen -----
  if (phase2) {
    push();
    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(10);
    noStroke();
    fill(ausgangOffen ? color(0, 200, 80) : color(70));
    rect(AUSGANG.c * TILE, AUSGANG.r * TILE, 28, 28);
    fill(255);
    text('EXIT', AUSGANG.c * TILE, AUSGANG.r * TILE);
    pop();
  }
  for (let o of orbs) zeichneSchluessel(o.c, o.r, false);
  if (secretOrb) zeichneSchluessel(secretOrb.c, secretOrb.r, true);
 
  // ----- Punkte, Anzeigen, Hinweise -----
  push();
  noStroke();
  fill(255, 220, 150);
  for (let p of punkte) circle(p.c * TILE, p.r * TILE, 6);
 
  fill('white');
  textSize(20);
  textAlign(LEFT, CENTER);
  text('Tode: ' + tode + (ende ? '   GEWONNEN!' : ''), 16, 560);
  if (ende) noLoop();
 
  textAlign(CENTER, CENTER);
  text('Zeit: ' + zeitText(spielZeit), 384, 560);
 
  if (phase2) {
    textAlign(RIGHT, CENTER);
    text('Schlüssel: ' + (ORB_FELDER.length - orbs.length) + '/' + ORB_FELDER.length, 750, 560);
  }
 
  if (secretGeholt) {
    fill(255, 60, 60);
    textAlign(CENTER, CENTER);
    text('Proletarier aller Länder vereinigt euch!', 384, 588);
  }
 
  if (frameCount < hinweisBis && Math.floor(frameCount / 20) % 2 === 0) {
    fill(255, 215, 0);
    textSize(18);
    textAlign(CENTER, CENTER);
    text('Achtung: Die Gegner können jetzt warpen!', 384, 530);
  }
  pop();
 
  // ----- Gegner-KI -----
  for (let g of gegner) {
    // wartet (Spielstart oder nach Treffer)
    if (frameCount < g.freigabe) {
      g.vel.x = g.vel.y = 0;
      continue;
    }
 
    // Nach dem Secretorb: alle in einer Reihe hinter dir her
    if (secretGeholt) {
      let wo = spur[Math.max(0, spur.length - 1 - Math.round(ABSTAND * (gegner.indexOf(g) + 1)))];
      let weg = findePfad(zuFeld(g.x), zuFeld(g.y), wo[0], wo[1]);
      if (weg && weg.length > 1) bewegeZu(g, { x: weg[1][0] * TILE, y: weg[1][1] * TILE }, SPIELER_TEMPO * 0.9, weg);
      else g.vel.x = g.vel.y = 0;
      continue;
    }
 
    let gc = zuFeld(g.x), gr = zuFeld(g.y);
    let pc = zuFeld(spielerlv2.x), pr = zuFeld(spielerlv2.y);
    let pfadSpieler = findePfad(gc, gr, pc, pr);
    let dist = pfadSpieler ? pfadSpieler.length - 1 : Infinity;
 
    let pfad = null;
    let endZiel = { x: spielerlv2.x, y: spielerlv2.y };
    let verfolgen = false;
 
    if (g.typ === 'jaeger') {                       // immer direkt hinter dir her
      verfolgen = dist <= SICHTWEITE;
      pfad = pfadSpieler;
 
    } else if (g.typ === 'lauerer') {               // schneidet dir den Weg ab
      if (dist <= 3) {
        verfolgen = true;
        pfad = pfadSpieler;
      } else {
        // Ziel: 4 Felder vor dem Spieler, bei Wand schrittweise zurück
        let tc = pc + spielerDX * 4, tr = pr + spielerDY * 4;
        while (!istFrei(tc, tr) && (tc !== pc || tr !== pr)) {
          tc -= spielerDX;
          tr -= spielerDY;
        }
        pfad = findePfad(gc, gr, tc, tr);
        endZiel = { x: tc * TILE, y: tr * TILE };
        verfolgen = pfad !== null && dist <= SICHTWEITE;
      }
 
    } else if (g.typ === 'zufaller') {              // streift herum, greift nur aus der Nähe an
      verfolgen = dist <= 5;
      pfad = pfadSpieler;
 
    } else if (g.typ === 'feigling') {              // greift aus der Ferne an, flieht aus der Nähe
      verfolgen = true;
      if (dist <= 6) g.flieht = true;               // Hysterese gegen Zittern
      else if (dist >= 9) g.flieht = false;
      if (!g.flieht) {
        pfad = pfadSpieler;
      } else {
        let ecke = fluchtEcke(g);
        pfad = findePfad(gc, gr, ecke[0], ecke[1]);
        endZiel = { x: ecke[0] * TILE, y: ecke[1] * TILE };
      }
    }
 
    let gTempo = phase2 ? SPIELER_TEMPO * 0.9 : TEMPO[g.typ];
 
    if (verfolgen && pfad) {
      g.nachsteC = null;   // altes Streif-Ziel vergessen
      let ziel = pfad.length > 1 ? { x: pfad[1][0] * TILE, y: pfad[1][1] * TILE } : endZiel;
      bewegeZu(g, ziel, gTempo, pfad);
    } else {
      streife(g, gTempo);
    }
  }
 
  // ----- Treffer -----
  if (!ende && !secretGeholt && frameCount >= schutzBis) {
    let getroffen = gegner.some(g => frameCount >= g.freigabe && spielerlv2.overlapping(g));
 
    if (getroffen) {
      tode++;
      schaedel.push({ c: zuFeld(spielerlv2.x), r: zuFeld(spielerlv2.y) });
 
      // Schlüsselphase: alle Schlüssel erscheinen wieder (ein offenes Secretorb verschwindet)
      if (phase2 && !secretGeholt) {
        orbs = ORB_FELDER.map(([c, r]) => ({ c, r }));
        secretOrb = null;
      }
 
      // Ecken, die kein Gegner in unter 6 Feldern erreicht
      let sichere = ECKEN.filter(e => !gegner.some(g => {
        let p = findePfad(zuFeld(g.x), zuFeld(g.y), e[0], e[1]);
        return p && p.length - 1 < 6;
      }));
 
      let wahl = random(sichere.length > 0 ? sichere : ECKEN);
      spielerlv2.x = wahl[0] * TILE;
      spielerlv2.y = wahl[1] * TILE;
      spielerlv2.vel.x = spielerlv2.vel.y = 0;
      spur = [[wahl[0], wahl[1]]];
 
      // 1,5 s Schutz, Gegner warten kurz
      schutzBis = frameCount + 90;
      for (let g of gegner) g.freigabe = Math.max(g.freigabe, frameCount + 60);
    }
  }
 
  // Blinken während der Schutzzeit
  spielerlv2.visible = frameCount >= schutzBis || Math.floor(frameCount / 6) % 2 === 0;
}
 
// ===================== GRAFIK =====================
 
// Wählt einmal pro Feld das Hintergrundbild (damit nichts flackert)
function baueBoden() {
  bodenPlan = mapPlan.map(zeile => [...zeile].map(z =>
    z === '#' ? (random() < 0.6 ? mauerBilder[3] : random(mauerBilder.slice(0, 3))) : random(sandBilder)));
}
 
// Zeichnet ein Bild in echter Größe ("nativ" = Breite der Originaldatei)
function zeichneBild(bild, x, y, nativ, zentriert) {
  if (!bild || !bild.width) return;
  let h = Math.round(bild.height * nativ / bild.width);
  if (zentriert) {
    x -= Math.floor(nativ / 2);
    y -= Math.floor(h / 2);
  }
  image(bild, x, y, nativ, h);
}
 
// Bild auf Feld (c, r); Feldmitte liegt bei c * 32, daher 16 px versetzen
function feldBild(bild, c, r) {
  zeichneBild(bild, c * TILE - TILE / 2, r * TILE - TILE / 2, TILE, false);
}
 
// Dreht Winkel w (Grad) auf kürzestem Weg Richtung (dx, dy)
function dreheZu(w, dx, dy, tempo) {
  let diff = ((Math.atan2(dx, -dy) * 180 / Math.PI - w + 540) % 360 + 360) % 360 - 180;
  return ((w + diff * tempo + 180) % 360 + 360) % 360 - 180;
}
 
// Dreht eine Mumie in Laufrichtung; im Stand behält sie ihre Richtung
function richteAus(s) {
  let dx = Math.abs(s.vel.x) > 0.1 ? Math.sign(s.vel.x) : 0;
  let dy = Math.abs(s.vel.y) > 0.1 ? Math.sign(s.vel.y) : 0;
  if (dx || dy) s.winkel = dreheZu(s.winkel, dx, dy, MUMIE_DREHTEMPO);
}
 
// Animierte Figur in der Mitte ihres Sprites; nach dem Secretorb rot
function zeichneFigur(sp, ablauf, takt, nativ, winkel, spiegeln) {
  let bewegt = sp.vel.x !== 0 || sp.vel.y !== 0;
  sp.animZaehler = bewegt ? (sp.animZaehler || 0) + 1 : 0;
  let versatz = bewegt ? (sp.animVersatz || 0) : 0;
  let bild = ablauf[Math.floor((sp.animZaehler + versatz) / takt) % ablauf.length];
 
  push();
  imageMode(CORNER);
  if (winkel) {
    angleMode(DEGREES);
    rotate(winkel);
  }
  if (spiegeln) scale(-1, 1);
  if (secretGeholt) tint(255, 70, 70);
  zeichneBild(bild, 0, 0, nativ, true);
  pop();
}
 
// Schlüssel mit leichtem Auf und Ab; lila = Secretorb
function zeichneSchluessel(c, r, lila) {
  push();
  imageMode(CORNER);
  if (lila) tint(200, 80, 255);
  zeichneBild(schluesselBild, c * TILE, r * TILE + Math.round(2 * Math.sin(frameCount * 0.1)), 32, true);
  pop();
}
 
// ===================== HILFSFUNKTIONEN =====================
const zuFeld = p => Math.round(p / TILE);
 
function zeitText(ms) {
  let s = Math.floor(ms / 1000);
  return nf(Math.floor(s / 60), 2) + ':' + nf(s % 60, 2) + '.' + Math.floor((ms % 1000) / 100);
}
 
// Steht der Spieler auf der Mitte von Feld (c, r)?
const aufFeld = (c, r) => Math.hypot(spielerlv2.x - c * TILE, spielerlv2.y - r * TILE) < 14;
 
// Feld innerhalb der Map und keine Wand?
const istFrei = (c, r) => r >= 0 && r < mapPlan.length && c >= 0 && c < mapPlan[0].length && mapPlan[r][c] !== '#';
 
// Alle Wegfelder außer den Warp-Tunnel-Rändern
function freieFelder() {
  let liste = [];
  for (let r = 0; r < mapPlan.length; r++)
    for (let c = 1; c < mapPlan[r].length - 1; c++)
      if (mapPlan[r][c] === '.') liste.push({ c, r });
  return liste;
}
 
// Secretorb: mindestens 8 Felder vom Spieler weg, nicht auf dem Ausgang
function zufallsFeld() {
  return random(freieFelder().filter(f =>
    !(f.c === AUSGANG.c && f.r === AUSGANG.r) &&
    Math.hypot(f.c - zuFeld(spielerlv2.x), f.r - zuFeld(spielerlv2.y)) > 8));
}
 
// Weglänge in Feldern
const laenge = (a, b, c, d) => findePfad(a, b, c, d).length - 1;
 
// Fluchtecke des Feiglings: früher dort als der Spieler und möglichst weit weg von ihm.
// Bleibt gespeichert, bis erreicht oder der Spieler näher dran ist.
function fluchtEcke(g) {
  let gc = zuFeld(g.x), gr = zuFeld(g.y), pc = zuFeld(spielerlv2.x), pr = zuFeld(spielerlv2.y);
 
  let e = g.fluchtEcke;
  if (e) {
    let dg = laenge(gc, gr, e[0], e[1]), ds = laenge(pc, pr, e[0], e[1]);
    if (dg > 0 && ds > dg) return e;
  }
 
  let beste = null, bestScore = -Infinity;
  for (let k of ECKEN) {
    let dg = laenge(gc, gr, k[0], k[1]), ds = laenge(pc, pr, k[0], k[1]);
    if (dg === 0) continue;
    if (ds - dg > bestScore) {
      bestScore = ds - dg;
      beste = k;
    }
  }
  g.fluchtEcke = beste || ECKEN[0];
  return g.fluchtEcke;
}
 
// Breitensuche: kürzester Weg [[c,r], ...] oder null. Ab Phase 2 mit Warp am Rand.
function findePfad(startC, startR, zielC, zielR) {
  let key = (c, r) => c + ',' + r;
  let queue = [[startC, startR]];
  let kommtVon = { [key(startC, startR)]: null };
 
  while (queue.length > 0) {
    let [c, r] = queue.shift();
 
    if (c === zielC && r === zielR) {
      let pfad = [], aktuell = [c, r];
      while (aktuell) {
        pfad.unshift(aktuell);
        aktuell = kommtVon[key(aktuell[0], aktuell[1])];
      }
      return pfad;
    }
 
    for (let [dc, dr] of RICHTUNGEN) {
      let nc = c + dc, nr = r + dr;
      if (phase2 && dr === 0) nc = (nc + mapPlan[0].length) % mapPlan[0].length;
      if (istFrei(nc, nr) && !(key(nc, nr) in kommtVon)) {
        kommtVon[key(nc, nr)] = [c, r];
        queue.push([nc, nr]);
      }
    }
  }
  return null;
}
 
// Bewegt einen Gegner entlang des Pfades, immer nur auf EINER Achse:
// erst in die Gangmitte, dann laufen. So schneidet er keine Ecken.
function bewegeZu(g, ziel, tempo, pfad) {
  g.vel.x = g.vel.y = 0;
 
  // Warp-Schritt: in die Feldmitte laufen, dann auf die andere Seite springen
  if (pfad.length > 1 && Math.abs(pfad[1][0] - pfad[0][0]) > 1) {
    let mitteX = zuFeld(g.x) * TILE;
    if (Math.abs(g.x - mitteX) < 3) g.x = pfad[1][0] * TILE;
    else g.vel.x = Math.sign(mitteX - g.x) * tempo;
    return;
  }
 
  let cx = zuFeld(g.x) * TILE, cy = zuFeld(g.y) * TILE;
  let horizontal = pfad.length > 1 && pfad[1][0] !== pfad[0][0];
  let vertikal = pfad.length > 1 && pfad[1][1] !== pfad[0][1];
 
  if (horizontal) {
    if (Math.abs(g.y - cy) > 1) g.vel.y = Math.sign(cy - g.y) * tempo;
    else g.vel.x = Math.sign(ziel.x - g.x) * tempo;
  } else if (vertikal) {
    if (Math.abs(g.x - cx) > 1) g.vel.x = Math.sign(cx - g.x) * tempo;
    else g.vel.y = Math.sign(ziel.y - g.y) * tempo;
  } else {
    // schon auf dem Zielfeld: direkt zum Zielpunkt (1 px Toleranz gegen Zittern)
    g.vel.x = Math.abs(ziel.x - g.x) > 1 ? Math.sign(ziel.x - g.x) * tempo : 0;
    g.vel.y = Math.abs(ziel.y - g.y) > 1 ? Math.sign(ziel.y - g.y) * tempo : 0;
  }
}
 
// Zufälliges Herumstreifen, Feld für Feld, ohne gleich umzudrehen (außer in Sackgassen)
function streife(g, tempo) {
  let c = zuFeld(g.x), r = zuFeld(g.y);
 
  let angekommen = g.nachsteC == null ||
    (Math.abs(g.x - g.nachsteC * TILE) < 2 && Math.abs(g.y - g.nachsteR * TILE) < 2);
 
  if (angekommen) {
    let optionen = RICHTUNGEN.map(([dc, dr]) => [c + dc, r + dr])
      .filter(([nc, nr]) => istFrei(nc, nr) && !(nc === g.vorC && nr === g.vorR));
    if (optionen.length === 0) optionen.push([g.vorC ?? c, g.vorR ?? r]);
 
    let wahl = random(optionen);
    g.vorC = c;
    g.vorR = r;
    g.nachsteC = wahl[0];
    g.nachsteR = wahl[1];
  }
 
  bewegeZu(g, { x: g.nachsteC * TILE, y: g.nachsteR * TILE }, tempo, [[c, r], [g.nachsteC, g.nachsteR]]);
}
 