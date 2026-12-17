// Alle Spielwerte an einer Stelle. Zum Balancen nur hier etwas ändern.
export const CONFIG = {
  day: {
    lengthSec: 150,        // Länge eines Tages in Sekunden
    deliveries: 3,         // Lieferungen pro Tag (später bis 10)
    announceSec: 4,        // so lange läuft der Ton, bevor das Tor aufgeht
    piecesPerDelivery: 9,  // Schrottteile pro Lieferung
    gateOpenSec: 8,        // so lange bleibt das Tor offen
  },
  delivery: {
    gravity: 18,           // Fallbeschleunigung der Schrottteile
    throwMin: 10,           // Wurfgeschwindigkeit durchs Tor (m/s)
    throwMax: 14,
  },
  player: {
    speed: 5,              // Meter pro Sekunde
    eyeHeight: 1.7,
    reach: 3.6,            // Reichweite der Werkzeuge
  },
  bucket: {
    slots: 8,              // Eimer-Kapazität
  },
  machine: {
    secondsPerPiece: 1.6,  // Dauer pro Teil im Schredder
  },
  scrap: {
    // weight = belegte Eimer-Plätze, value = Geld pro Teil, chance = Anteil an Lieferung
    blech:      { weight: 1, value: 10, chance: 0.55, color: 0xb9c2cc, product: 'stahl' },
    motor:      { weight: 2, value: 25, chance: 0.30, color: 0xd9531e, product: 'kupfer' },
    elektronik: { weight: 1, value: 60, chance: 0.15, color: 0x2fa8d8, product: 'gold' },
  },
  // Was aus dem Schredder kommt
  products: {
    stahl:  { shape: 'barren', color: 0xaeb7c2 },
    kupfer: { shape: 'barren', color: 0xc9733a },
    gold:   { shape: 'muenze', color: 0xffc83a },
  },
};
