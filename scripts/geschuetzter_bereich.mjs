#!/usr/bin/env node
// Ver- und entschlüsselt den Inhalt von /intern/ (AES-256-GCM, Schlüssel aus Passphrase per PBKDF2).
//   node scripts/geschuetzter_bereich.mjs verschluesseln intern-klartext/inhalt.html
//   node scripts/geschuetzter_bereich.mjs entschluesseln intern-klartext/inhalt.html
// Die Passphrase wird abgefragt oder aus ETHICSAT_PASSPHRASE gelesen, nie als Argument übergeben.
import { readFile, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ITERATIONEN, entschluesseln, schluesselAbleiten } from '../public/assets/intern.mjs';

export const MINDESTLAENGE = 20;
const ZIEL = fileURLToPath(new URL('../public/intern/inhalt.json', import.meta.url));
const base64 = (bytes) => Buffer.from(bytes).toString('base64');

export async function verschluesseln(klartext, passphrase) {
  if (passphrase.length < MINDESTLAENGE) {
    throw new Error(`Die Passphrase braucht mindestens ${MINDESTLAENGE} Zeichen, z. B. sechs zufällige Wörter.`);
  }
  const salz = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const schluessel = await schluesselAbleiten(passphrase, salz, ITERATIONEN, 'encrypt');
  const daten = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, schluessel, new TextEncoder().encode(klartext));
  return { iterationen: ITERATIONEN, salz: base64(salz), iv: base64(iv), daten: base64(daten) };
}

function passphraseLesen() {
  if (process.env.ETHICSAT_PASSPHRASE) return Promise.resolve(process.env.ETHICSAT_PASSPHRASE);
  return new Promise((fertig) => {
    const eingabe = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    eingabe.question('Passphrase (Eingabe bleibt unsichtbar): ', (wert) => { eingabe.close(); console.log(); fertig(wert); });
    eingabe._writeToOutput = () => {};
  });
}

async function main([befehl, datei]) {
  if (!['verschluesseln', 'entschluesseln'].includes(befehl) || !datei) {
    throw new Error('Aufruf: node scripts/geschuetzter_bereich.mjs verschluesseln|entschluesseln <Klartextdatei>');
  }
  const passphrase = await passphraseLesen();
  if (befehl === 'verschluesseln') {
    const paket = await verschluesseln(await readFile(datei, 'utf8'), passphrase);
    await writeFile(ZIEL, `${JSON.stringify(paket, null, 2)}\n`);
    console.log('public/intern/inhalt.json geschrieben. Danach: python3 scripts/sync_github_pages_root.py');
  } else {
    await writeFile(datei, await entschluesseln(JSON.parse(await readFile(ZIEL, 'utf8')), passphrase), { flag: 'wx' });
    console.log(`${datei} geschrieben. Diese Datei nicht committen.`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((fehler) => { console.error(fehler.message); process.exitCode = 1; });
}
