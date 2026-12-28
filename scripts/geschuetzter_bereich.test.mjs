import assert from 'node:assert/strict';
import test from 'node:test';
import { entschluesseln } from '../public/assets/intern.mjs';
import { verschluesseln } from './geschuetzter_bereich.mjs';

const passphrase = crypto.randomUUID(); // nur für diesen Testlauf
const klartext = '<h2>Prüfstand</h2><p>Größe, Maß, „Zitat“</p>';

test('Inhalt lässt sich mit der richtigen Passphrase lesen', async () => {
  const paket = await verschluesseln(klartext, passphrase);
  assert.ok(!JSON.stringify(paket).includes('Prüfstand'));
  assert.equal(await entschluesseln(paket, passphrase), klartext);
});

test('falsche Passphrase und veränderte Daten werden abgewiesen', async () => {
  const paket = await verschluesseln(klartext, passphrase);
  await assert.rejects(entschluesseln(paket, `${passphrase}x`));
  const bytes = Buffer.from(paket.daten, 'base64');
  bytes[0] ^= 1;
  await assert.rejects(entschluesseln({ ...paket, daten: bytes.toString('base64') }, passphrase));
});

test('zu kurze Passphrase wird abgelehnt, Salz und IV sind jedes Mal neu', async () => {
  await assert.rejects(verschluesseln(klartext, 'zu kurz'), /mindestens 20 Zeichen/);
  const [a, b] = await Promise.all([verschluesseln(klartext, passphrase), verschluesseln(klartext, passphrase)]);
  assert.notEqual(a.salz, b.salz);
  assert.notEqual(a.iv, b.iv);
});
