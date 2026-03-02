/**
 * Fisher-Yates Shuffle – fair und gleichverteilt
 */
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Erstellt zufällige Gruppen aus Nummern 1 bis teilnehmerAnzahl
 * @param {number} teilnehmerAnzahl - Anzahl Teilnehmer (z.B. 32)
 * @param {number} gruppenAnzahl - Anzahl Gruppen (z.B. 4)
 * @returns {Array<Array<number>>} Array von Gruppen
 */
function gruppenErstellen(teilnehmerAnzahl, gruppenAnzahl) {
  // Array [1, 2, 3, ..., N] erstellen
  const nummern = Array.from({ length: teilnehmerAnzahl }, (_, i) => i + 1);

  // Zufällig mischen
  const gemischt = shuffle(nummern);

  // In Gruppen aufteilen (Modulo-Verteilung = faire Verteilung auch bei Rest)
  const gruppen = Array.from({ length: gruppenAnzahl }, () => []);
  gemischt.forEach((num, index) => {
    gruppen[index % gruppenAnzahl].push(num);
  });

  return gruppen;
}

/**
 * Erstellt zufällige KO-Runden-Paarungen
 * @param {number} teilnehmerAnzahl - Muss gerade Zahl sein
 * @returns {Array<[number, number]>} Array von Match-Paarungen
 */
function koRundeErstellen(teilnehmerAnzahl) {
  const nummern = Array.from({ length: teilnehmerAnzahl }, (_, i) => i + 1);
  const gemischt = shuffle(nummern);

  const paarungen = [];
  for (let i = 0; i < gemischt.length; i += 2) {
    paarungen.push([gemischt[i], gemischt[i + 1]]);
  }

  return paarungen;
}

module.exports = { shuffle, gruppenErstellen, koRundeErstellen };